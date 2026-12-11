
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const BUCKET = "company-assets";
const MAX_FILE_SIZE = 25 * 1024 * 1024;

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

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

export async function GET(request: NextRequest) {
  const denied = await authorize();
  if (denied) return denied;

  const supabase = await createSupabaseServerClient();
  const { searchParams } = new URL(request.url);

  const search = searchParams.get("search")?.trim() || "";
  const status = searchParams.get("status") || "all";
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(
    50,
    Math.max(1, Number(searchParams.get("limit") || 10))
  );

  let query = supabase
    .from("company_documents")
    .select("*", { count: "exact" });

  if (search) {
    query = query.or(
      `title.ilike.%${search}%,description.ilike.%${search}%,file_name.ilike.%${search}%`
    );
  }

  if (status !== "all") {
    query = query.eq("publication_status", status);
  }

  const from = (page - 1) * limit;

  const { data, error, count } = await query
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false })
    .range(from, from + limit - 1);

  if (error) {
    return NextResponse.json(
      { success: false, message: "Unable to load company documents." },
      { status: 500 }
    );
  }

  const total = count || 0;

  return NextResponse.json({
    success: true,
    documents: data || [],
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    page,
    limit,
  });
}

export async function POST(request: NextRequest) {
  const denied = await authorize();
  if (denied) return denied;

  const supabase = await createSupabaseServerClient();

  let uploadedPath: string | null = null;

  try {
    const formData = await request.formData();

    const title = String(formData.get("title") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const documentType = String(formData.get("document_type") || "other");
    const isDownloadable = formData.get("is_downloadable") === "true";
    const file = formData.get("file");

    if (!title || title.length > 180) {
      return NextResponse.json(
        { success: false, message: "Enter a title of up to 180 characters." },
        { status: 400 }
      );
    }

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "Select a document to upload." },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, message: "Use a PDF, Word, Excel or PowerPoint document." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, message: "The document must be smaller than 25 MB." },
        { status: 400 }
      );
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath = `documents/${randomUUID()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(storagePath, file, {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Company document upload failed:", uploadError.message);

      return NextResponse.json(
        { success: false, message: "Document upload failed. Check storage permissions." },
        { status: 500 }
      );
    }

    uploadedPath = storagePath;

    const { data: userData } = await supabase.auth.getUser();

    const { data: document, error: insertError } = await supabase
      .from("company_documents")
      .insert({
        title,
        description: description || null,
        document_type: documentType,
        storage_path: storagePath,
        file_name: file.name,
        file_size: file.size,
        mime_type: file.type,
        is_downloadable: isDownloadable,
        publication_status: "draft",
        created_by: userData.user?.id || null,
        updated_by: userData.user?.id || null,
      })
      .select("*")
      .single();

    if (insertError) {
      await supabase.storage.from(BUCKET).remove([storagePath]);

      console.error("Company document record creation failed:", insertError.message);

      return NextResponse.json(
        { success: false, message: "The file uploaded, but its document record could not be saved." },
        { status: 500 }
      );
    }

    uploadedPath = null;

    return NextResponse.json({
      success: true,
      message: "Company document uploaded successfully as a draft.",
      document,
    }, { status: 201 });
  } catch (error) {
    if (uploadedPath) {
      await supabase.storage.from(BUCKET).remove([uploadedPath]);
    }

    console.error("Company documents API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to process the document." },
      { status: 500 }
    );
  }
}
        
