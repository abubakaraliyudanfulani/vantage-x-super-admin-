
import { NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const result = await verifySuperAdminAccess();

    if (!result.authorized) {
      return NextResponse.json(
        {
          success: false,
          message: "Super Administrator access could not be verified.",
        },
        {
          status:
            result.reason === "NOT_AUTHENTICATED" ? 401 : 403,
        }
      );
    }

    return NextResponse.json({
      success: true,
      administrator: {
        id: result.userId,
        name: result.fullName,
        email: result.email,
        role: result.role,
      },
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Authentication verification is temporarily unavailable.",
      },
      { status: 500 }
    );
  }
}
