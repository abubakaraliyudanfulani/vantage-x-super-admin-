
/**
 * Corporate Management Centre access configuration.
 *
 * All access must be verified by the existing
 * Super Admin authentication system.
 */

export const CORPORATE_ACCESS = {
  requiredRole: "CEO",
  requiredPermission: "view_system",
} as const;

/**
 * These are planned management capabilities.
 *
 * They are not independent permissions yet.
 * Do not use them to authorize API requests until
 * matching permissions exist in the database.
 */
export const CORPORATE_CAPABILITIES = [
  "manage_identity",
  "manage_leadership",
  "manage_departments",
  "manage_documents",
  "manage_media",
  "manage_publication",
  "restore_versions",
  "view_audit_logs",
] as const;

export type CorporateCapability =
  (typeof CORPORATE_CAPABILITIES)[number];
