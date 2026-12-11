
export type PublicationStatus =
  | "draft"
  | "review"
  | "published"
  | "archived";

export type CorporateAssetType =
  | "company_logo"
  | "ceo_portrait"
  | "company_profile"
  | "corporate_banner"
  | "corporate_gallery";

export interface CompanyInformation {
  id?: string;
  name: string;
  division: string;
  tagline: string;
  founder: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  overview: string;
  mission: string;
  vision: string;
  values: string;
  publication_status: PublicationStatus;
  created_at?: string;
  updated_at?: string;
}

export interface CorporateAsset {
  id: string;
  asset_type: CorporateAssetType;
  file_name: string;
  storage_path: string;
  public_url: string;
  mime_type: string;
  file_size: number;
}

export interface CorporateLeadership {
  id: string;
  full_name: string;
  position: string;
  biography: string | null;
  portrait_public_url?: string | null;
  email?: string | null;
  display_order: number;
  is_featured: boolean;
  publication_status: PublicationStatus;
}

export interface CorporateDepartment {
  id: string;
  name: string;
  description: string | null;
  display_order: number;
  publication_status: PublicationStatus;
}

export interface CorporateDocument {
  id: string;
  title: string;
  description?: string | null;
  file_name: string;
  storage_path: string;
  public_url: string;
  publication_status: PublicationStatus;
}
