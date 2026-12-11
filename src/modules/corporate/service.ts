
import type {
  CompanyInformation,
  CorporateAsset,
  CorporateAssetType,
  PublicationStatus,
} from "./types";

type ApiResult<T> = {
  success: boolean;
  data: T;
  message?: string;
};

async function apiRequest<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    cache: "no-store",
    headers: {
      ...(options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error || "The corporate service request failed."
    );
  }

  return result as T;
}

export async function getCompanyInformation(): Promise<CompanyInformation | null> {
  const result = await apiRequest<{
    company: CompanyInformation | null;
  }>("/api/company-information");

  return result.company;
}

export async function updateCompanyInformation(
  company: Partial<CompanyInformation>
): Promise<CompanyInformation> {
  const result = await apiRequest<{
    company: CompanyInformation;
  }>("/api/company-information", {
    method: "PUT",
    body: JSON.stringify(company),
  });

  return result.company;
}

export async function getCorporateAssets(): Promise<CorporateAsset[]> {
  const result = await apiRequest<{
    assets: CorporateAsset[];
  }>("/api/company-assets");

  return result.assets || [];
}

export async function uploadCorporateAsset(
  assetType: CorporateAssetType,
  file: File
): Promise<void> {
  const formData = new FormData();

  formData.append("asset_type", assetType);
  formData.append("file", file);

  await apiRequest<{
    message?: string;
  }>("/api/company-assets", {
    method: "POST",
    body: formData,
  });
}

export async function deleteCorporateAsset(
  assetType: CorporateAssetType
): Promise<void> {
  await apiRequest<{
    message?: string;
  }>(
    `/api/company-assets?asset_type=${encodeURIComponent(assetType)}`,
    {
      method: "DELETE",
    }
  );
}

export async function updatePublicationStatus(
  status: PublicationStatus
): Promise<CompanyInformation> {
  return updateCompanyInformation({
    publication_status: status,
  });
}
