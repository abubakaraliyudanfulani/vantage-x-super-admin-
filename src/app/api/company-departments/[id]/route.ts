import { NextRequest, NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const TYPES = [
  "department",
  "business_division",
  "service",
  "subsidiary",
] as const;

const STATUSES = ["draft", "published", "archived"] as const;

type RouteContext = {
  params: Promise<{ id: string }>;
};

function validId(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function authorize() {
  const access = await verifySuperAdminAccess();

  if (!access.authorized) {
    return {
      response: NextResponse.json(
        { success: false, message: "Super Admin access denied." },
        { status: 403 }
      ),
      supabase: null,
    };
  }

  const supabase = await createSupabaseServerClient();

  return { response: null, supabase };
}

export async function GET(
  _request: NextRequest,
  context: RouteContext
) {
  const { id } = await context.params;

  if (!validId(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid department ID." },
      { status: 400 }
    );
  }

  const auth = await authorize();
  if (auth.response) return auth.response;

  const { data, error } = await auth.supabase!
    .from("company_departments")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { success: false, message: "Unable to retrieve department." },
      { status: 500 }
    );
  }

  if (!data) {
    return NextResponse.json(
      { success: false, message: "Department not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, department: data });
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  const { id } = await context.params;

  if (!validId(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid department ID." },
      { status: 400 }
    );
  }

  const auth = await authorize();
  if (auth.response) return auth.response;

  const supabase = auth.supabase!;

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { success: false, message: "Authentication required." },
      { status: 401 }
    );
  }

  const body: unknown = await request.json().catch(() => null);

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { success: false, message: "Invalid request data." },
      { status: 400 }
    );
  }

  const input = body as Record<string, unknown>;
  const updates: Record<string, unknown> = {};

  if ("name" in input) {
    if (
      typeof input.name !== "string" ||
      !input.name.trim() ||
      input.name.trim().length > 120
    ) {
      return NextResponse.json(
        { success: false, message: "Enter a valid department name." },
        { status: 400 }
      );
    }

    updates.name = input.name.trim();
  }

  if ("slug" in input || "name" in input) {
    const source =
      typeof input.slug === "string" && input.slug.trim()
        ? input.slug
        : typeof updates.name === "string"
          ? updates.name
          : "";

    if (!source) {
      return NextResponse.json(
        { success: false, message: "Enter a valid department slug." },
        { status: 400 }
      );
    }

    const slug = makeSlug(source);

    if (!slug || slug.length > 140) {
      return NextResponse.json(
        { success: false, message: "Department slug is invalid." },
        { status: 400 }
      );
    }

    updates.slug = slug;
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

  if ("department_type" in input) {
    if (
      typeof input.department_type !== "string" ||
      !TYPES.includes(input.department_type as (typeof TYPES)[number])
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid department type." },
        { status: 400 }
      );
    }

    updates.department_type = input.department_type;
  }

  if ("display_order" in input) {
    if (
      typeof input.display_order !== "number" ||
      !Number.isInteger(input.display_order) ||
      input.display_order < 0
    ) {
      return NextResponse.json(
        { success: false, message: "Display order must be a non-negative integer." },
        { status: 400 }
      );
    }

    updates.display_order = input.display_order;
  }

  if ("is_active" in input) {
    if (typeof input.is_active !== "boolean") {
      return NextResponse.json(
        { success: false, message: "Invalid active status." },
        { status: 400 }
      );
    }

    updates.is_active = input.is_active;
  }

  if ("publication_status" in input) {
    if (
      typeof input.publication_status !== "string" ||
      !STATUSES.includes(input.publication_status as (typeof STATUSES)[number])
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid publication status." },
        { status: 400 }
      );
    }

    updates.publication_status = input.publication_status;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { success: false, message: "No valid changes were supplied." },
      { status: 400 }
    );
  }

  updates.updated_by = user.id;
  updates.updated_at = new Date().toISOString();

  const { data, error } = await supabase
    .from("company_departments")
    .update(updates)
    .eq("id", id)
    .select("*")
    .maybeSingle();

  if (error?.code === "23505") {
    return NextResponse.json(
      { success: false, message: "That department slug is already in use." },
      { status: 409 }
    );
  }

  if (error) {
    return NextResponse.json(
      { success: false, message: "Unable to update department." },
      { status: 500 }
    );
  }

  if (!data) {
    return NextResponse.json(
      { success: false, message: "Department not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Department updated successfully.",
    department: data,
  });
}

export async function DELETE(
  _request: NextRequest,
  context: RouteContext
) {
  const { id } = await context.params;

  if (!validId(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid department ID." },
      { status: 400 }
    );
  }

  const auth = await authorize();
  if (auth.response) return auth.response;

  const supabase = auth.supabase!;

  const { data: department, error: lookupError } = await supabase
    .from("company_departments")
    .select("id, publication_status")
    .eq("id", id)
    .maybeSingle();

  if (lookupError) {
    return NextResponse.json(
      { success: false, message: "Unable to verify department." },
      { status: 500 }
    );
  }

  if (!department) {
    return NextResponse.json(
      { success: false, message: "Department not found." },
      { status: 404 }
    );
  }

  if (department.publication_status === "published") {
    return NextResponse.json(
      {
        success: false,
        message: "Published departments cannot be deleted. Archive them instead.",
      },
      { status: 409 }
    );
  }

  const { error } = await supabase
    .from("company_departments")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json(
      { success: false, message: "Unable to delete department." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Department deleted successfully.",
  });
}
  
