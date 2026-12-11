
import { NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const allowedStatuses = ["draft", "published", "archived"] as const;

type PublicationStatus = (typeof allowedStatuses)[number];

async function authorize() {
  const access = await verifySuperAdminAccess();

  if (!access.authorized) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        { success: false, error: "Access denied." },
        { status: 403 }
      ),
    };
  }

  return { authorized: true as const, access };
}

function isValidText(value: unknown, maxLength: number) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.trim().length <= maxLength
  );
}

export async function GET(request: Request) {
  const auth = await authorize();

  if (!auth.authorized) return auth.response;

  try {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search")?.trim() || "";
    const status = searchParams.get("status") || "all";

    const page = Math.max(
      1,
      Number.parseInt(searchParams.get("page") || "1", 10) || 1
    );

    const limit = Math.min(
      100,
      Math.max(
        1,
        Number.parseInt(searchParams.get("limit") || "20", 10) || 20
      )
    );

    if (
      status !== "all" &&
      !allowedStatuses.includes(status as PublicationStatus)
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid publication filter." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    let query = supabase
      .from("company_leadership")
      .select("*", { count: "exact" })
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (status !== "all") {
      query = query.eq("publication_status", status);
    }

    if (search) {
      const safeSearch = search.replace(/[,%()]/g, " ");
      query = query.or(
        `full_name.ilike.%${safeSearch}%,position.ilike.%${safeSearch}%`
      );
    }

    const from = (page - 1) * limit;

    const { data, error, count } = await query.range(
      from,
      from + limit - 1
    );

    if (error) {
      console.error("Leadership retrieval failed:", error.message);

      return NextResponse.json(
        { success: false, error: "Unable to retrieve leadership records." },
        { status: 500 }
      );
    }

    const total = count || 0;
    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      success: true,
      members: data || [],
      total,
      totalPages,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Unexpected server error." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const auth = await authorize();

  if (!auth.authorized) return auth.response;

  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid request data." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;

    const fullName =
      typeof input.full_name === "string"
        ? input.full_name.trim()
        : "";

    const position =
      typeof input.position === "string"
        ? input.position.trim()
        : "";

    if (!isValidText(fullName, 160)) {
      return NextResponse.json(
        { success: false, error: "A valid full name is required." },
        { status: 400 }
      );
    }

    if (!isValidText(position, 160)) {
      return NextResponse.json(
        { success: false, error: "A valid position is required." },
        { status: 400 }
      );
    }

    const requestedStatus =
      input.publication_status === undefined
        ? "draft"
        : input.publication_status;

    if (
      typeof requestedStatus !== "string" ||
      !allowedStatuses.includes(requestedStatus as PublicationStatus)
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid publication status." },
        { status: 400 }
      );
    }

    const publicationStatus =
      requestedStatus as PublicationStatus;

    const requestedOrder =
      input.display_order === undefined ? 0 : input.display_order;

    if (
      typeof requestedOrder !== "number" ||
      !Number.isInteger(requestedOrder) ||
      requestedOrder < 0
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid display order." },
        { status: 400 }
      );
    }

    const displayOrder = requestedOrder;

    if (
      input.is_featured !== undefined &&
      typeof input.is_featured !== "boolean"
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid featured setting." },
        { status: 400 }
      );
    }

    if (
      input.biography !== undefined &&
      input.biography !== null &&
      (typeof input.biography !== "string" ||
        input.biography.length > 10000)
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid biography." },
        { status: 400 }
      );
    }

    if (
      input.email !== undefined &&
      input.email !== null &&
      (typeof input.email !== "string" || input.email.length > 254)
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid email." },
        { status: 400 }
      );
    }

    if (
      typeof input.email === "string" &&
      input.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())
    ) {
      return NextResponse.json(
        { success: false, error: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (
      input.portrait_asset_id !== undefined &&
      input.portrait_asset_id !== null &&
      typeof input.portrait_asset_id !== "string"
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid portrait asset reference." },
        { status: 400 }
      );
    }

    const portraitAssetId =
      typeof input.portrait_asset_id === "string"
        ? input.portrait_asset_id
        : null;

    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("company_leadership")
      .insert({
        full_name: fullName,
        position,
        biography:
          typeof input.biography === "string"
            ? input.biography.trim()
            : null,
        portrait_asset_id: portraitAssetId,
        email:
          typeof input.email === "string"
            ? input.email.trim() || null
            : null,
        display_order: displayOrder,
        is_featured: input.is_featured === true,
        publication_status: publicationStatus,
        created_by: auth.access.userId,
        updated_by: auth.access.userId,
      })
      .select()
      .single();

    if (error) {
      console.error("Leadership creation failed:", error.message);

      return NextResponse.json(
        { success: false, error: "Unable to create leadership record." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Leadership record created successfully.",
        member: data,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request or unexpected server error." },
      { status: 400 }
    );
  }
}
