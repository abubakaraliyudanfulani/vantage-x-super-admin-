
import { NextRequest, NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const BUCKET = "company-assets";

const STATUSES = ["draft", "published", "archived"] as const;

async function authorize() {
  const access = await verifySuperAdminAccess();

  if (!access.authorized) {
    return NextResponse.json(
      { success: false, message: "Access denied." },
      { status: 403 }
    );
  }

  return null;
}

function validId(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

export async function GET(
  _request: NextRequest,
  context: RouteContext
) {
  const denied = await authorize();
  if (denied) return denied;

  const { id } = await context.params;

  if (!validId(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid document ID." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();

  const { data: document, error } = await supabase
    .from("company_documents")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !document) {
    return NextResponse.json(
      { success: false, message: "Document not found." },
      { status: 404 }
    );
  }

  const { data: signed, error: signedError } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(document.storage_path, 300);

  if (signedError || !signed?.signedUrl) {
    return NextResponse.json(
      { success: false, message: "Unable to generate a secure document link." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    document,
    downloadUrl: signed.signedUrl,
  });
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  const denied = await authorize();
  if (denied) return denied;

  const { id } = await context.params;

  if (!validId(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid document ID." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();

  try {
    const body: unknown = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid document information." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;
    const updates: Record<string, string | boolean | number | null> = {};

    if ("title" in input) {
      if (
        typeof input.title !== "string" ||
        !input.title.trim() ||
        input.title.trim().length > 180
      ) {
        return NextResponse.json(
          { success: false, message: "Enter a valid document title." },
          { status: 400 }
        );
      }

      updates.title = input.title.trim();
    }

    if ("description" in input) {
      if (
        input.description !== null &&
        typeof input.description !== "string"
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid description." },
          { status: 400 }
        );
      }

      updates.description =
        typeof input.description === "string"
          ? input.description.trim()
          : null;
    }

    if ("document_type" in input) {
      if (
        typeof input.document_type !== "string" ||
        !input.document_type.trim() ||
        input.document_type.length > 80
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid document category." },
          { status: 400 }
        );
      }

      updates.document_type = input.document_type.trim();
    }

    if ("is_downloadable" in input) {
      if (typeof input.is_downloadable !== "boolean") {
        return NextResponse.json(
          { success: false, message: "Invalid download setting." },
          { status: 400 }
        );
      }

      updates.is_downloadable = input.is_downloadable;
    }

    if ("publication_status" in input) {
      if (
        typeof input.publication_status !== "string" ||
        !STATUSES.includes(
          input.publication_status as (typeof STATUSES)[number]
        )
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid publication status." },
          { status: 400 }
        );
      }

      updates.publication_status = input.publication_status;
    }

    if ("display_order" in input) {
      if (
        typeof input.display_order !== "number" ||
        !Number.isInteger(input.display_order) ||
        input.display_order < 0
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid display order." },
          { status: 400 }
        );
      }

      updates.display_order = input.display_order;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, message: "No valid changes were provided." },
        { status: 400 }
      );
    }

    const { data: userData } = await supabase.auth.getUser();

    const { data: document, error } = await supabase
      .from("company_documents")
      .update({
        ...updates,
        updated_by: userData.user?.id || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error || !document) {
      return NextResponse.json(
        { success: false, message: "Unable to update this document." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Document information updated.",
      document,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to process document changes." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: RouteContext
) {
  const denied = await authorize();
  if (denied) return denied;

  const { id } = await context.params;

  if (!validId(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid document ID." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();

  const { data: document, error: lookupError } = await supabase
    .from("company_documents")
    .select("id, storage_path, publication_status")
    .eq("id", id)
    .maybeSingle();

  if (lookupError || !document) {
    return NextResponse.json(
      { success: false, message: "Document not found." },
      { status: 404 }
    );
  }

  if (document.publication_status === "published") {
    return NextResponse.json(
      {
        success: false,
        message: "Published documents cannot be deleted. Archive the document instead.",
      },
      { status: 409 }
    );
  }

  const { error: deleteError } = await supabase
    .from("company_documents")
    .delete()
    .eq("id", id);

  if (deleteError) {
    return NextResponse.json(
      { success: false, message: "Unable to delete this document record." },
      { status: 500 }
    );
  }

  const { error: storageError } = await supabase.storage
    .from(BUCKET)
    .remove([document.storage_path]);

  if (storageError) {
    console.error("Document storage cleanup failed:", storageError.message);

    return NextResponse.json({
      success: true,
      message: "Document record deleted, but its stored file could not be removed.",
    });
  }

  return NextResponse.json({
    success: true,
    message: "Document and stored file deleted successfully.",
  });
}
