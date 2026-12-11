
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createCommunityAdminClient } from "@/lib/supabase/community-admin";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const access = await verifySuperAdminAccess();

    if (!access.authorized) {
      return NextResponse.json(
        { error: "Super Admin access denied." },
        { status: 403 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { data: permitted, error: permissionError } =
      await supabase.rpc("vx_super_admin_has_permission", {
        p_permission_code: "administer_community_platform",
      });

    if (permissionError || permitted !== true) {
      return NextResponse.json(
        { error: "Community administration permission denied." },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!uuidPattern.test(id)) {
      return NextResponse.json(
        { error: "Invalid member ID." },
        { status: 400 }
      );
    }

    const community = createCommunityAdminClient();

    const { data: member, error } = await community
      .from("profiles")
      .select(
        "id, full_name, username, bio, avatar_url, created_at, updated_at"
      )
      .eq("id", id)
      .maybeSingle();

    if (error) {
      console.error("Community member detail retrieval failed:", {
        code: error.code,
        message: error.message,
      });

      return NextResponse.json(
        { error: "Unable to retrieve member details." },
        { status: 500 }
      );
    }

    if (!member) {
      return NextResponse.json(
        { error: "Community member not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, member },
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
