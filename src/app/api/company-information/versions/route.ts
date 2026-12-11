
import { NextRequest, NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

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

  return {
    response: null,
    supabase: await createSupabaseServerClient(),
  };
}

export async function GET() {
  const auth = await authorize();
  if (auth.response) return auth.response;

  const { data, error } = await auth.supabase!
    .from("company_information_versions")
    .select("id, company_record_id, version_number, change_summary, created_at, created_by")
    .eq("company_record_id", "main")
    .order("version_number", { ascending: false });

  if (error) {
    return NextResponse.json(
      { success: false, message: "Unable to retrieve version history." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    versions: data || [],
    total: data?.length || 0,
  });
}

export async function POST(request: NextRequest) {
  const auth = await authorize();
  if (auth.response) return auth.response;

  const supabase = auth.supabase!;

  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { success: false, message: "Authentication required." },
      { status: 401 }
    );
  }

  const body: unknown = await request.json().catch(() => ({}));
  const input =
    body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : {};

  const summary =
    typeof input.change_summary === "string"
      ? input.change_summary.trim().slice(0, 500)
      : "Manual company information backup";

  const { data: company, error: companyError } = await supabase
    .from("company_information")
    .select("*")
    .eq("id", "main")
    .maybeSingle();

  if (companyError) {
    return NextResponse.json(
      { success: false, message: "Unable to read company information." },
      { status: 500 }
    );
  }

  if (!company) {
    return NextResponse.json(
      { success: false, message: "Company information record not found." },
      { status: 404 }
    );
  }

  const { data: latest, error: latestError } = await supabase
    .from("company_information_versions")
    .select("version_number")
    .eq("company_record_id", "main")
    .order("version_number", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (latestError) {
    return NextResponse.json(
      { success: false, message: "Unable to determine the next version." },
      { status: 500 }
    );
  }

  const nextVersion = (latest?.version_number || 0) + 1;

  const { data: version, error: insertError } = await supabase
    .from("company_information_versions")
    .insert({
      company_record_id: "main",
      version_number: nextVersion,
      snapshot: company,
      change_summary: summary || "Manual company information backup",
      created_by: user.id,
    })
    .select("id, company_record_id, version_number, change_summary, created_at, created_by")
    .single();

  if (insertError) {
    return NextResponse.json(
      {
        success: false,
        message:
          insertError.code === "23505"
            ? "A version was created at the same time. Please try again."
            : "Unable to save company information version.",
      },
      { status: insertError.code === "23505" ? 409 : 500 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Company information version saved successfully.",
    version,
  });
}
  
