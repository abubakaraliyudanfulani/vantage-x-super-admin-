
import { NextRequest, NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const COMPANY_FIELDS = [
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

export async function GET(
  _request: NextRequest,
  context: RouteContext
) {
  const { id } = await context.params;
  const auth = await authorize();

  if (auth.response) return auth.response;

  const { data, error } = await auth.supabase!
    .from("company_information_versions")
    .select("*")
    .eq("id", id)
    .eq("company_record_id", "main")
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { success: false, message: "Unable to retrieve version." },
      { status: 500 }
    );
  }

  if (!data) {
    return NextResponse.json(
      { success: false, message: "Version not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    version: data,
  });
}

export async function POST(
  _request: NextRequest,
  context: RouteContext
) {
  const { id } = await context.params;
  const auth = await authorize();

  if (auth.response) return auth.response;

  const supabase = auth.supabase!;

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { success: false, message: "Authentication required." },
      { status: 401 }
    );
  }

  const { data: version, error: versionError } = await supabase
    .from("company_information_versions")
    .select("*")
    .eq("id", id)
    .eq("company_record_id", "main")
    .maybeSingle();

  if (versionError) {
    return NextResponse.json(
      { success: false, message: "Unable to retrieve selected version." },
      { status: 500 }
    );
  }

  if (!version) {
    return NextResponse.json(
      { success: false, message: "Selected version was not found." },
      { status: 404 }
    );
  }

  const snapshot = version.snapshot;

  if (
    !snapshot ||
    typeof snapshot !== "object" ||
    Array.isArray(snapshot)
  ) {
    return NextResponse.json(
      { success: false, message: "The selected snapshot is invalid." },
      { status: 422 }
    );
  }

  const { data: current, error: currentError } = await supabase
    .from("company_information")
    .select("*")
    .eq("id", "main")
    .maybeSingle();

  if (currentError || !current) {
    return NextResponse.json(
      { success: false, message: "Unable to retrieve current company information." },
      { status: 500 }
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
      { success: false, message: "Unable to prepare a safety backup." },
      { status: 500 }
    );
  }

  const nextVersion = (latest?.version_number || 0) + 1;

  const { error: backupError } = await supabase
    .from("company_information_versions")
    .insert({
      company_record_id: "main",
      version_number: nextVersion,
      snapshot: current,
      change_summary: `Safety backup before restoring version ${version.version_number}`,
      created_by: user.id,
    });

  if (backupError) {
    return NextResponse.json(
      { success: false, message: "Safety backup failed. Restoration was cancelled." },
      { status: 500 }
    );
  }

  const updates: Record<string, unknown> = {};

  for (const field of COMPANY_FIELDS) {
    if (field in snapshot) {
      updates[field] = snapshot[field];
    }
  }

  updates.updated_by = user.id;
  updates.updated_at = new Date().toISOString();

  const { data: restored, error: restoreError } = await supabase
    .from("company_information")
    .update(updates)
    .eq("id", "main")
    .select("*")
    .single();

  if (restoreError) {
    return NextResponse.json(
      {
        success: false,
        message: "Restoration failed. The safety backup has been preserved.",
      },
      { status: 500 }
    );
  }

  await supabase.from("company_publication_logs").insert({
    action: "restore",
    content_type: "company_information",
    content_id: "main",
    details: {
      restored_version: version.version_number,
      safety_backup_version: nextVersion,
    },
    performed_by: user.id,
  });

  return NextResponse.json({
    success: true,
    message: `Company information restored from version ${version.version_number}.`,
    safety_backup_version: nextVersion,
    company: restored,
  });
}
