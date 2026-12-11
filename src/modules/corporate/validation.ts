
import type {
  CompanyInformation,
  CorporateAssetType,
} from "./types";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

const MAX_TEXT_LENGTH = 10000;

function isBlank(value: string): boolean {
  return value.trim().length === 0;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidWebsite(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateCompanyInformation(
  company: CompanyInformation
): ValidationResult {
  const errors: string[] = [];

  const requiredFields: {
    field: keyof CompanyInformation;
    label: string;
  }[] = [
    { field: "name", label: "Company name" },
    { field: "division", label: "Business division" },
    { field: "tagline", label: "Corporate tagline" },
    { field: "founder", label: "Founder / CEO" },
    { field: "location", label: "Headquarters" },
    { field: "email", label: "Official email" },
    { field: "phone", label: "Official telephone" },
    { field: "overview", label: "Company overview" },
    { field: "mission", label: "Mission statement" },
    { field: "vision", label: "Vision statement" },
    { field: "values", label: "Corporate values" },
  ];

  for (const item of requiredFields) {
    const value = company[item.field];

    if (typeof value !== "string" || isBlank(value)) {
      errors.push(`${item.label} is required.`);
    }
  }

  for (const item of requiredFields) {
    const value = company[item.field];

    if (
      typeof value === "string" &&
      value.length > MAX_TEXT_LENGTH
    ) {
      errors.push(`${item.label} is too long.`);
    }
  }

  if (
    company.email &&
    !isValidEmail(company.email.trim())
  ) {
    errors.push("Enter a valid official email address.");
  }

  if (
    company.website &&
    !isValidWebsite(company.website.trim())
  ) {
    errors.push("Enter a valid HTTP or HTTPS website URL.");
  }

  if (
    company.phone &&
    !/^[+0-9\s().-]{7,25}$/.test(company.phone.trim())
  ) {
    errors.push("Enter a valid telephone number.");
  }

  if (
    company.publication_status !== "draft" &&
    company.publication_status !== "review" &&
    company.publication_status !== "published" &&
    company.publication_status !== "archived"
  ) {
    errors.push("The publication status is invalid.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateCorporateAsset(
  file: File,
  assetType: CorporateAssetType
): ValidationResult {
  const errors: string[] = [];

  const maximumSize = 20 * 1024 * 1024;

  const allowedTypes: Record<CorporateAssetType, string[]> = {
    company_logo: [
      "image/png",
      "image/jpeg",
      "image/webp",
    ],
    ceo_portrait: [
      "image/png",
      "image/jpeg",
      "image/webp",
    ],
    company_profile: [
      "application/pdf",
    ],
    corporate_banner: [
      "image/png",
      "image/jpeg",
      "image/webp",
    ],
    corporate_gallery: [
      "image/png",
      "image/jpeg",
      "image/webp",
    ],
  };

  if (file.size === 0) {
    errors.push("The selected file is empty.");
  }

  if (file.size > maximumSize) {
    errors.push("The maximum upload size is 20 MB.");
  }

  if (!allowedTypes[assetType]?.includes(file.type)) {
    errors.push("This file format is not supported for this asset.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
