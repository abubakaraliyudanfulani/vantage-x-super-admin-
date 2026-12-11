
import type {
  CorporateAssetType,
  PublicationStatus,
} from "./types";

export const CORPORATE_NAME = "VANTAGE X GROUP LTD";

export const CORPORATE_DIVISION = "Estates & Co.";

export const CORPORATE_TAGLINE =
  "Building Value. Creating Opportunities.";

export const CORPORATE_NAVIGATION = [
  {
    id: "overview",
    label: "Executive Overview",
    description: "Corporate performance and management summary",
    href: "/dashboard/website/company-information",
  },
  {
    id: "identity",
    label: "Corporate Identity",
    description: "Official company information and identity",
    href: "/dashboard/website/company-information/identity",
  },
  {
    id: "leadership",
    label: "Executive Leadership",
    description: "Founder, directors and management",
    href: "/dashboard/website/company-information/leadership",
  },
  {
    id: "divisions",
    label: "Business Divisions",
    description: "Departments and business units",
    href: "/dashboard/website/company-information/divisions",
  },
  {
    id: "profile",
    label: "Company Profile",
    description: "Corporate history, services and strategy",
    href: "/dashboard/website/company-information/profile",
  },
  {
    id: "media",
    label: "Media Library",
    description: "Logos, portraits and corporate imagery",
    href: "/dashboard/website/company-information/media",
  },
  {
    id: "documents",
    label: "Documents & Publications",
    description: "Official corporate documents",
    href: "/dashboard/website/company-information/documents",
  },
  {
    id: "publishing",
    label: "Website Publishing",
    description: "Review and publication controls",
    href: "/dashboard/website/company-information/publishing",
  },
  {
    id: "history",
    label: "Version History",
    description: "Previous records and restoration",
    href: "/dashboard/website/company-information/history",
  },
  {
    id: "governance",
    label: "Governance & Audit",
    description: "Permissions and administrative activity",
    href: "/dashboard/website/company-information/governance",
  },
] as const;

export const CORPORATE_ASSET_DEFINITIONS: {
  type: CorporateAssetType;
  title: string;
  description: string;
  accept: string;
  maximumSizeMB: number;
}[] = [
  {
    type: "company_logo",
    title: "Company Logo",
    description: "Official corporate logo",
    accept: "image/png,image/jpeg,image/webp",
    maximumSizeMB: 20,
  },
  {
    type: "ceo_portrait",
    title: "CEO Portrait",
    description: "Official founder and CEO portrait",
    accept: "image/png,image/jpeg,image/webp",
    maximumSizeMB: 20,
  },
  {
    type: "company_profile",
    title: "Company Profile",
    description: "Official corporate profile PDF",
    accept: "application/pdf",
    maximumSizeMB: 20,
  },
  {
    type: "corporate_banner",
    title: "Corporate Banner",
    description: "Official website and promotional banners",
    accept: "image/png,image/jpeg,image/webp",
    maximumSizeMB: 20,
  },
  {
    type: "corporate_gallery",
    title: "Corporate Gallery",
    description: "Approved corporate photographs",
    accept: "image/png,image/jpeg,image/webp",
    maximumSizeMB: 20,
  },
];

export const PUBLICATION_STATUS_LABELS: Record<
  PublicationStatus,
  string
> = {
  draft: "Draft",
  review: "Under Review",
  published: "Published",
  archived: "Archived",
};

export const PUBLICATION_STATUS_DESCRIPTIONS: Record<
  PublicationStatus,
  string
> = {
  draft: "Private working content",
  review: "Awaiting approval",
  published: "Approved for public presentation",
  archived: "Retained for historical reference",
};
  
