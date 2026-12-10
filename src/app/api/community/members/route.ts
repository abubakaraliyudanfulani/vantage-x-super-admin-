
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createCommunityAdminClient } from "@/lib/supabase/community-admin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Verify the existing Super Admin authentication.
    const access = await verifySuperAdminAccess();

    if (!access.authorized) {
      return NextResponse.json(
        { error: "Super Admin access denied." },
        { status: 403 }
      );
    }

    // Verify specific Community-management permission.
    const supabase = await createSupabaseServerClient();

    const { data: permitted, error: permissionError } =
      await supabase.rpc("vx_super_admin_has_permission", {
        p_permission_code: "administer_community_platform",
      });

    if (permissionError || permitted !== true) {
      return NextResponse.json(
        { error: "Community management permission denied." },
        { status: 403 }
      );
    }

    // Retrieve Community profiles only after authorization.
    const community = createCommunityAdminClient();

    const { data: members, error } = await community
      .from("profiles")
      .select(
        "id, full_name, username, bio, avatar_url, created_at, updated_at"
      )
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
    console.error("Community member retrieval failed:", {
  code: error.code,
  message: error.message,
  details: error.details,
  hint: error.hint,
});
      return NextResponse.json(
        { error: "Unable to retrieve Community members." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        total: members.length,
        members,
      },
      {
        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
