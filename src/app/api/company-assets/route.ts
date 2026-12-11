
import { NextResponse } from "next/server";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const BUCKET = "company-assets";
const MAX_FILE_SIZE = 20 * 1024 * 1024;

const assetTypes = [
  "company_logo",
  "ceo_portrait",
  "company_profile",
] as const;

type AssetType = (typeof assetTypes)[number];

const allowedTypes: Record<AssetType, string[]> = {
  company_logo: ["image/png", "image/jpeg", "image/webp"],
  ceo_portrait: ["image/png", "image/jpeg", "image/webp"],
  company_profile: ["application/pdf"],
};

async function authorize() {
  return verifySuperAdminAccess();
}

export async function GET() {
  const access = await authorize();

  if (!access.authorized) {
    return NextResponse.json(
      { error: "Access denied." },
      { status: 403 }
    );
  }

  try {
    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("company_assets")
      .select("*")
      .order("asset_type");

    if (error) {
      return NextResponse.json(
        { error: "Unable to retrieve company assets." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      assets: data,
    });
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const access = await authorize();

  if (!access.authorized) {
    return NextResponse.json(
      { error: "Access denied." },
      { status: 403 }
    );
  }

  try {
    const formData = await request.formData();
    const assetType = formData.get("asset_type");
    const file = formData.get("file");

    if (
      typeof assetType !== "string" ||
      !assetTypes.includes(assetType as AssetType)
    ) {
      return NextResponse.json(
        { error: "Invalid asset type." },
        { status: 400 }
      );
    }

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select a file." },
        { status: 400 }
      );
    }

    const type = assetType as AssetType;

    if (!allowedTypes[type].includes(file.type)) {
      return NextResponse.json(
        { error: "This file type is not allowed for this asset." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File must be larger than 0 and no bigger than 20 MB." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const {
      data: previousAsset,
      error: lookupError,
    } = await supabase
      .from("company_assets")
      .select("storage_path")
      .eq("asset_type", type)
      .maybeSingle();

    if (lookupError) {
      return NextResponse.json(
        { error: "Unable to check the existing asset." },
        { status: 500 }
      );
    }

    const safeFileName = file.name
      .replace(/[^a-zA-Z0-9._-]/g, "_")
      .slice(-120);

    const storagePath =
      `${type}/${crypto.randomUUID()}-${safeFileName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(storagePath, file, {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error(
        "Company asset upload failed:",
        uploadError.message
      );

      return NextResponse.json(
        { error: "Unable to upload the file. Check Storage permissions." },
        { status: 500 }
      );
    }

    const { data: publicData } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(storagePath);

    const {
      data: savedAsset,
      error: saveError,
    } = await supabase
      .from("company_assets")
      .upsert(
        {
          asset_type: type,
          file_name: file.name,
          storage_path: storagePath,
          public_url: publicData.publicUrl,
          mime_type: file.type,
          file_size: file.size,
          uploaded_by: access.userId,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "asset_type" }
      )
      .select()
      .single();

    if (saveError) {
      await supabase.storage
        .from(BUCKET)
        .remove([storagePath]);

      console.error(
        "Company asset registry update failed:",
        saveError.message
      );

      return NextResponse.json(
        { error: "File uploaded, but its database record could not be saved." },
        { status: 500 }
      );
    }

    if (previousAsset?.storage_path) {
      await supabase.storage
        .from(BUCKET)
        .remove([previousAsset.storage_path]);
    }

    return NextResponse.json({
      success: true,
      message: "Company asset uploaded successfully.",
      asset: savedAsset,
    });
  } catch {
    return NextResponse.json(
      { error: "An unexpected upload error occurred." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const access = await authorize();

  if (!access.authorized) {
    return NextResponse.json(
      { error: "Access denied." },
      { status: 403 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const assetType = searchParams.get("asset_type");

    if (
      !assetType ||
      !assetTypes.includes(assetType as AssetType)
    ) {
      return NextResponse.json(
        { error: "Invalid asset type." },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { data: asset, error: lookupError } = await supabase
      .from("company_assets")
      .select("id, storage_path")
      .eq("asset_type", assetType)
      .maybeSingle();

    if (lookupError) {
      return NextResponse.json(
        { error: "Unable to find the company asset." },
        { status: 500 }
      );
    }

    if (!asset) {
      return NextResponse.json(
        { error: "This company asset does not exist." },
        { status: 404 }
      );
    }

    const { error: deleteRecordError } = await supabase
      .from("company_assets")
      .delete()
      .eq("id", asset.id);

    if (deleteRecordError) {
      return NextResponse.json(
        { error: "Unable to remove the asset record." },
        { status: 500 }
      );
    }

    const { error: storageError } = await supabase.storage
      .from(BUCKET)
      .remove([asset.storage_path]);

    if (storageError) {
      console.error(
        "Company asset storage cleanup failed:",
        storageError.message
      );

      return NextResponse.json({
        success: true,
        message:
          "Asset record removed, but its stored file could not be deleted. Storage cleanup is required.",
        storageCleanupRequired: true,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Company asset deleted successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "An unexpected deletion error occurred." },
      { status: 500 }
    );
  }
}
  
