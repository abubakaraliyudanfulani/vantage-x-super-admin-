
import { NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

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
      return NextResponse.json(
        { error: "Unable to retrieve company information." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, company: data });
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
    const body = await request.json();

    const fields = [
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
    ] as const;

    const company: Record<string, string | null> = {};

    for (const field of fields) {
      const value = body[field];

      if (value !== undefined) {
        if (typeof value !== "string") {
          return NextResponse.json(
            { error: `Invalid value for ${field}.` },
            { status: 400 }
          );
        }

        company[field] = value.trim();
      }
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
      console.error("Company information save failed:", error.message);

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
