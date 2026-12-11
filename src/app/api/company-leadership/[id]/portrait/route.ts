
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const BUCKET = "company-assets";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

async function authorize() {
  const access = await verifySuperAdminAccess();

  if (!access.authorized) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        { success: false, message: "Access denied." },
        { status: 403 }
      ),
    };
  }

  return { authorized: true as const };
}

function validId(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

export async function POST(
  request: NextRequest,
  context: RouteContext
) {
  const permission = await authorize();

  if (!permission.authorized) {
    return permission.response;
  }

  const { id } = await context.params;

  if (!validId(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid leadership record ID." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();

  try {
    const { data: existing, error: lookupError } = await supabase
      .from("company_leadership")
      .select("id, portrait_storage_path")
      .eq("id", id)
      .maybeSingle();

    if (lookupError || !existing) {
      return NextResponse.json(
        { success: false, message: "Leadership record not found." },
        { status: 404 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("portrait");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "Please select an image." },
        { status: 400 }
      );
    }

    const extension = ALLOWED_TYPES[file.type];

    if (!extension) {
      return NextResponse.json(
        { success: false, message: "Use a JPG, PNG, or WEBP image." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, message: "The image must be smaller than 5 MB." },
        { status: 400 }
      );
    }

    const storagePath = `leadership/${id}/${randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(storagePath, file, {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Leadership portrait upload failed:", uploadError.message);

      return NextResponse.json(
        { success: false, message: "Image upload failed. Check storage permissions." },
        { status: 500 }
      );
    }

    const { data: publicData } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(storagePath);

    const { error: updateError } = await supabase
      .from("company_leadership")
      .update({
        portrait_file_name: file.name,
        portrait_storage_path: storagePath,
        portrait_public_url: publicData.publicUrl,
        portrait_mime_type: file.type,
        portrait_file_size: file.size,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (updateError) {
      await supabase.storage.from(BUCKET).remove([storagePath]);

      console.error("Leadership portrait record update failed:", updateError.message);

      return NextResponse.json(
        { success: false, message: "Image uploaded but could not be linked to the executive record." },
        { status: 500 }
      );
    }

    if (existing.portrait_storage_path) {
      await supabase.storage
        .from(BUCKET)
        .remove([existing.portrait_storage_path]);
    }

    return NextResponse.json({
      success: true,
      message: "Executive portrait uploaded successfully.",
      portrait: {
        fileName: file.name,
        publicUrl: publicData.publicUrl,
        storagePath,
      },
    });
  } catch (error) {
    console.error("Leadership portrait API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to process the portrait upload." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: RouteContext
) {
  const permission = await authorize();

  if (!permission.authorized) {
    return permission.response;
  }

  const { id } = await context.params;

  if (!validId(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid leadership record ID." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();

  try {
    const { data: existing, error: lookupError } = await supabase
      .from("company_leadership")
      .select("id, portrait_storage_path")
      .eq("id", id)
      .maybeSingle();

    if (lookupError || !existing) {
      return NextResponse.json(
        { success: false, message: "Leadership record not found." },
        { status: 404 }
      );
    }

    const { error: updateError } = await supabase
      .from("company_leadership")
      .update({
        portrait_file_name: null,
        portrait_storage_path: null,
        portrait_public_url: null,
        portrait_mime_type: null,
        portrait_file_size: null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (updateError) {
      return NextResponse.json(
        { success: false, message: "Could not remove the portrait from the record." },
        { status: 500 }
      );
    }

    if (existing.portrait_storage_path) {
      await supabase.storage
        .from(BUCKET)
        .remove([existing.portrait_storage_path]);
    }

    return NextResponse.json({
      success: true,
      message: "Executive portrait removed successfully.",
    });
  } catch (error) {
    console.error("Leadership portrait removal error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to remove the portrait." },
      { status: 500 }
    );
  }
}
