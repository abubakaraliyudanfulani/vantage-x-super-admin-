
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

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET(request: NextRequest) {
  const denied = await authorize();
  if (denied) return denied;

  const supabase = await createSupabaseServerClient();
  const { searchParams } = new URL(request.url);

  const search = searchParams.get("search")?.trim() || "";
  const status = searchParams.get("status") || "all";
  const type = searchParams.get("type") || "all";

  let query = supabase
    .from("company_departments")
    .select("*", { count: "exact" });

  if (search) {
    query = query.or(
      `name.ilike.%${search}%,description.ilike.%${search}%`
    );
  }

  if (status !== "all") {
    query = query.eq("publication_status", status);
  }

  if (type !== "all") {
    query = query.eq("department_type", type);
  }

  const { data, error, count } = await query
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { success: false, message: "Unable to load departments." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    departments: data || [],
    total: count || 0,
  });
}

export async function POST(request: NextRequest) {
  const denied = await authorize();
  if (denied) return denied;

  const supabase = await createSupabaseServerClient();

  try {
    const body: unknown = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid department information." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;

    const name =
      typeof input.name === "string" ? input.name.trim() : "";

    const description =
      typeof input.description === "string"
        ? input.description.trim()
        : "";

    const departmentType =
      typeof input.department_type === "string"
        ? input.department_type
        : "department";

    const displayOrder =
      typeof input.display_order === "number"
        ? input.display_order
        : 0;

    if (!name || name.length > 120) {
      return NextResponse.json(
        { success: false, message: "Enter a name of up to 120 characters." },
        { status: 400 }
      );
    }

    if (!TYPES.includes(departmentType as (typeof TYPES)[number])) {
      return NextResponse.json(
        { success: false, message: "Invalid department type." },
        { status: 400 }
      );
    }

    if (
      !Number.isInteger(displayOrder) ||
      displayOrder < 0
    ) {
      return NextResponse.json(
        { success: false, message: "Display order must be a non-negative whole number." },
        { status: 400 }
      );
    }

    const slug = makeSlug(
      typeof input.slug === "string" && input.slug.trim()
        ? input.slug
        : name
    );

    if (!slug || slug.length > 140) {
      return NextResponse.json(
        { success: false, message: "Enter a valid department URL slug." },
        { status: 400 }
      );
    }

    const { data: userData } = await supabase.auth.getUser();

    const { data: department, error } = await supabase
      .from("company_departments")
      .insert({
        name,
        slug,
        description: description || null,
        department_type: departmentType,
        display_order: displayOrder,
        is_active: true,
        publication_status: "draft",
        created_by: userData.user?.id || null,
        updated_by: userData.user?.id || null,
      })
      .select("*")
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { success: false, message: "That department URL slug is already in use." },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { success: false, message: "Unable to create department." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Department created as a draft.",
      department,
    }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to process department information." },
      { status: 400 }
    );
  }
}
