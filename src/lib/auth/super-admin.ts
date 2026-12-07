
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type SuperAdminAccessResult =
  | {
      authorized: true;
      userId: string;
      email: string | undefined;
      fullName: string;
      role: "CEO";
    }
  | {
      authorized: false;
      reason:
        | "NOT_AUTHENTICATED"
        | "PROFILE_NOT_FOUND"
        | "ACCOUNT_INACTIVE"
        | "INSUFFICIENT_ROLE"
        | "PERMISSION_DENIED"
        | "VERIFICATION_FAILED";
    };

export async function verifySuperAdminAccess(): Promise<SuperAdminAccessResult> {
  try {
    const supabase = await createSupabaseServerClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        authorized: false,
        reason: "NOT_AUTHENTICATED",
      };
    }

    const { data: profile, error: profileError } = await supabase
      .from("admin_profiles")
      .select("user_id, full_name, role, is_active")
      .eq("user_id", user.id)
      .maybeSingle();

    if (profileError) {
      console.error("Super Admin profile verification failed.");
      return {
        authorized: false,
        reason: "VERIFICATION_FAILED",
      };
    }

    if (!profile) {
      return {
        authorized: false,
        reason: "PROFILE_NOT_FOUND",
      };
    }

    if (profile.is_active !== true) {
      return {
        authorized: false,
        reason: "ACCOUNT_INACTIVE",
      };
    }

    if (profile.role !== "CEO") {
      return {
        authorized: false,
        reason: "INSUFFICIENT_ROLE",
      };
    }

    const { data: hasPermission, error: permissionError } =
      await supabase.rpc("vx_super_admin_has_permission", {
        p_permission_code: "view_system",
      });

    if (permissionError || hasPermission !== true) {
      return {
        authorized: false,
        reason: "PERMISSION_DENIED",
      };
    }

    return {
      authorized: true,
      userId: user.id,
      email: user.email,
      fullName: profile.full_name || "VANTAGE X Administrator",
      role: "CEO",
    };
  } catch {
    return {
      authorized: false,
      reason: "VERIFICATION_FAILED",
    };
  }
}
