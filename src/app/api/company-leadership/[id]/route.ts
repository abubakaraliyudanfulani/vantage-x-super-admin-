
import { NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const validStatuses = ["draft", "published", "archived"] as const;

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function authorize() {
  const access = await verifySuperAdminAccess();

  if (!access.authorized) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        { success: false, error: "Access denied." },
        { status: 403 }
      ),
    };
  }

  return { authorized: true as const, access };
}

function validUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function validStatus(value: unknown) {
  return (
    typeof value === "string" &&
    validStatuses.includes(value as (typeof validStatuses)[number])
  );
}

async function recordAudit(
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  userId: string,
  action: string,
  id: string,
  details: Record<string, unknown> = {}
) {
  const { error } = await supabase
    .from("company_publication_logs")
    .insert({
      action,
      content_type: "leadership",
      content_id: id,
      details,
      performed_by: userId,
    });

  if (error) {
    console.error("Leadership audit logging failed:", error.message);
  }
}

export async function GET(
  _request: Request,
  context: RouteContext
) {
  const auth = await authorize();

  if (!auth.authorized) return auth.response;

  try {
    const { id } = await context.params;

    if (!validUuid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid leadership record ID." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("company_leadership")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      console.error("Leadership retrieval failed:", error.message);

      return NextResponse.json(
        { success: false, error: "Unable to retrieve leadership record." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { success: false, error: "Leadership record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      member: data,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Unexpected server error." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  context: RouteContext
) {
  const auth = await authorize();

  if (!auth.authorized) return auth.response;

  try {
    const { id } = await context.params;

    if (!validUuid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid leadership record ID." },
        { status: 400 }
      );
    }

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid request data." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;

    const allowedFields = [
      "full_name",
      "position",
      "biography",
      "portrait_asset_id",
      "email",
      "display_order",
      "is_featured",
      "publication_status",
    ];

    const unknownFields = Object.keys(input).filter(
      (key) => !allowedFields.includes(key)
    );

    if (unknownFields.length > 0) {
      return NextResponse.json(
        { success: false, error: "Request contains unsupported fields." },
        { status: 400 }
      );
    }

    if (Object.keys(input).length === 0) {
      return NextResponse.json(
        { success: false, error: "No changes were supplied." },
        { status: 400 }
      );
    }

    const updates: Record<string, unknown> = {};

    if (input.full_name !== undefined) {
      if (
        typeof input.full_name !== "string" ||
        !input.full_name.trim() ||
        input.full_name.trim().length > 160
      ) {
        return NextResponse.json(
          { success: false, error: "Invalid full name." },
          { status: 400 }
        );
      }

      updates.full_name = input.full_name.trim();
    }

    if (input.position !== undefined) {
      if (
        typeof input.position !== "string" ||
        !input.position.trim() ||
        input.position.trim().length > 160
      ) {
        return NextResponse.json(
          { success: false, error: "Invalid position." },
          { status: 400 }
        );
      }

      updates.position = input.position.trim();
    }

    if (input.biography !== undefined) {
      if (
        input.biography !== null &&
        (typeof input.biography !== "string" ||
          input.biography.length > 10000)
      ) {
        return NextResponse.json(
          { success: false, error: "Invalid biography." },
          { status: 400 }
        );
      }

      updates.biography =
        typeof input.biography === "string"
          ? input.biography.trim() || null
          : null;
    }

    if (input.email !== undefined) {
      if (
        input.email !== null &&
        typeof input.email !== "string"
      ) {
        return NextResponse.json(
          { success: false, error: "Invalid email." },
          { status: 400 }
        );
      }

      const email =
        typeof input.email === "string"
          ? input.email.trim()
          : "";

      if (
        email.length > 254 ||
        (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      ) {
        return NextResponse.json(
          { success: false, error: "Enter a valid email address." },
          { status: 400 }
        );
      }

      updates.email = email || null;
    }

    if (input.portrait_asset_id !== undefined) {
      if (
        input.portrait_asset_id !== null &&
        (typeof input.portrait_asset_id !== "string" ||
          !validUuid(input.portrait_asset_id))
      ) {
        return NextResponse.json(
          { success: false, error: "Invalid portrait asset reference." },
          { status: 400 }
        );
      }

      updates.portrait_asset_id = input.portrait_asset_id;
    }

    if (input.display_order !== undefined) {
      if (
        typeof input.display_order !== "number" ||
        !Number.isInteger(input.display_order) ||
        input.display_order < 0
      ) {
        return NextResponse.json(
          { success: false, error: "Invalid display order." },
          { status: 400 }
        );
      }

      updates.display_order = input.display_order;
    }

    if (input.is_featured !== undefined) {
      if (typeof input.is_featured !== "boolean") {
        return NextResponse.json(
          { success: false, error: "Invalid featured setting." },
          { status: 400 }
        );
      }

      updates.is_featured = input.is_featured;
    }

    if (input.publication_status !== undefined) {
      if (!validStatus(input.publication_status)) {
        return NextResponse.json(
          { success: false, error: "Invalid publication status." },
          { status: 400 }
        );
      }

      updates.publication_status = input.publication_status;
    }

    const supabase = await createSupabaseServerClient();

    const { data: existing, error: existingError } = await supabase
      .from("company_leadership")
      .select("id, publication_status")
      .eq("id", id)
      .maybeSingle();

    if (existingError) {
      return NextResponse.json(
        { success: false, error: "Unable to verify leadership record." },
        { status: 500 }
      );
    }

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Leadership record not found." },
        { status: 404 }
      );
    }

    updates.updated_by = auth.access.userId;
    updates.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from("company_leadership")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Leadership update failed:", error.message);

      return NextResponse.json(
        { success: false, error: "Unable to update leadership record." },
        { status: 500 }
      );
    }

    if (
      input.publication_status !== undefined &&
      input.publication_status !== existing.publication_status
    ) {
      await recordAudit(
        supabase,
        auth.access.userId,
        "leadership_status_changed",
        id,
        {
          previous_status: existing.publication_status,
          new_status: input.publication_status,
        }
      );
    } else {
      await recordAudit(
        supabase,
        auth.access.userId,
        "leadership_updated",
        id,
        { updated_fields: Object.keys(input) }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Leadership record updated successfully.",
      member: data,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request or unexpected server error." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: RouteContext
) {
  const auth = await authorize();

  if (!auth.authorized) return auth.response;

  try {
    const { id } = await context.params;

    if (!validUuid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid leadership record ID." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { data: existing, error: existingError } = await supabase
      .from("company_leadership")
      .select("id, full_name, publication_status")
      .eq("id", id)
      .maybeSingle();

    if (existingError) {
      return NextResponse.json(
        { success: false, error: "Unable to verify leadership record." },
        { status: 500 }
      );
    }

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Leadership record not found." },
        { status: 404 }
      );
    }

    if (existing.publication_status === "published") {
      return NextResponse.json(
        {
          success: false,
          error: "Unpublish or archive this executive before deleting the record.",
        },
        { status: 409 }
      );
    }

    const { error } = await supabase
      .from("company_leadership")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Leadership deletion failed:", error.message);

      return NextResponse.json(
        { success: false, error: "Unable to delete leadership record." },
        { status: 500 }
      );
    }

    await recordAudit(
      supabase,
      auth.access.userId,
      "leadership_deleted",
      id,
      { full_name: existing.full_name }
    );

    return NextResponse.json({
      success: true,
      message: "Leadership record deleted successfully.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Unexpected server error." },
      { status: 500 }
    );
  }
    }
          
