
import { NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const allowedFields = [
  "name",
  "division",
  "tagline",
  "founder",
  "location",
  "email",
  "phone",
  "website",
  "overview",
  "mission",
  "vision",
  "values",
  "publication_status",
] as const;

export async function GET() {
  const access = await verifySuperAdminAccess();

  if (!access.authorized) {
    return NextResponse.json(
      { error: "Access denied." },
      { status: 403 }
    );
  }

  try {
    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("company_information")
      .select("*")
      .eq("id", "main")
      .maybeSingle();

    if (error) {
      console.error("Company information retrieval failed:", error.message);

      return NextResponse.json(
        { error: "Unable to retrieve company information." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      company: data,
    });
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const access = await verifySuperAdminAccess();

  if (!access.authorized) {
    return NextResponse.json(
      { error: "Access denied." },
      { status: 403 }
    );
  }

  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { error: "Invalid request data." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;

    const company: Record<string, string> = {};

    for (const field of allowedFields) {
      const value = input[field];

      if (value === undefined) {
        continue;
      }

      if (value !== null && typeof value !== "string") {
        return NextResponse.json(
          { error: `Invalid value for ${field}.` },
          { status: 400 }
        );
      }

      company[field] =
        typeof value === "string" ? value.trim() : "";
    }

    
if (
  company.publication_status !== undefined &&
  company.publication_status !== "draft" &&
  company.publication_status !== "published"
) {
  return NextResponse.json(
    {
      error:
        "Publication status must be draft or published.",
    },
    { status: 400 }
  );
}
    
    if (!company.name?.trim()) {
      return NextResponse.json(
        { error: "Company name is required." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("company_information")
      .upsert(
        {
          id: "main",
          ...company,
          updated_by: access.userId,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" }
      )
      .select()
      .single();

    if (error) {
      console.error(
        "Company information save failed:",
        error.message
      );

      return NextResponse.json(
        { error: "Unable to save company information." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Company information saved successfully.",
      company: data,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request or unexpected server error." },
      { status: 400 }
    );
  }
}
