
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Eye,
  ShieldCheck,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  Upload,
  RefreshCw,
  ExternalLink,
  Trash2,
  Save,
  X,
} from "lucide-react";

const initialCompany = {
  name: "VANTAGE X GROUP LTD",
  division: "Estates & Co.",
  tagline: "Building Value. Creating Opportunities.",
  founder: "Abubakar Aliyu",
  location: "Kano State, Nigeria",
  email: "vantagexgroupltd@gmail.com",
  phone: "+2347084125531",
  website: "https://vantage-x-platform.vercel.app",
  overview:
    "VANTAGE X GROUP LTD is an ambitious Nigerian business organisation focused on real estate, investment, business development, corporate services and strategic partnerships. The company is committed to building sustainable value, creating opportunities and contributing to economic development.",
  mission:
    "To build value, create opportunities and deliver meaningful solutions through innovation, integrity and excellence.",
  vision:
    "To become a respected and influential business group recognised for sustainable development, strategic investment and long-term value creation.",
  values:
    "Integrity, Excellence, Innovation, Accountability, Partnership and Customer Satisfaction.",
};

type CompanyAsset = {
  id: string;
  asset_type: "company_logo" | "ceo_portrait" | "company_profile";
  file_name: string;
  storage_path: string;
  public_url: string;
  mime_type: string;
  file_size: number;
};

type AssetType = CompanyAsset["asset_type"];

const assetDefinitions: {
  type: AssetType;
  title: string;
  description: string;
  accept: string;
}[] = [
  {
    type: "company_logo",
    title: "Company Logo",
    description: "Official VANTAGE X corporate logo.",
    accept: "image/png,image/jpeg,image/webp",
  },
  {
    type: "ceo_portrait",
    title: "CEO Portrait",
    description: "Official founder and CEO photograph.",
    accept: "image/png,image/jpeg,image/webp",
  },
  {
    type: "company_profile",
    title: "Company Profile",
    description: "Official corporate profile PDF document.",
    accept: "application/pdf",
  },
];

export default function CompanyInformationPage() {
  const [company, setCompany] = useState(initialCompany);
  const [showPreview, setShowPreview] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const [assets, setAssets] = useState<CompanyAsset[]>([]);
  const [assetsLoading, setAssetsLoading] = useState(true);
  const [uploadingAsset, setUploadingAsset] = useState("");
  const [assetMessage, setAssetMessage] = useState("");

  function updateField(
    field: keyof typeof initialCompany,
    value: string
  ) {
    setCompany((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function loadCompanyInformation() {
    setIsLoading(true);

    try {
      const response = await fetch("/api/company-information", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to load company information."
        );
      }

      if (result.company) {
        setCompany({
          ...initialCompany,
          ...result.company,
        });
      }
    } catch (error) {
      setSaveMessage(
        error instanceof Error
          ? error.message
          : "Unable to load company information."
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function saveCompanyInformation() {
    setIsSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch("/api/company-information", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(company),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to save company information."
        );
      }

      setCompany({
        ...initialCompany,
        ...result.company,
      });

      setSaveMessage("Company information saved successfully.");
    } catch (error) {
      setSaveMessage(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred."
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function loadCompanyAssets() {
    setAssetsLoading(true);

    try {
      const response = await fetch("/api/company-assets", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to load company assets."
        );
      }

      setAssets(result.assets || []);
    } catch (error) {
      setAssetMessage(
        error instanceof Error
          ? error.message
          : "Unable to load company assets."
      );
    } finally {
      setAssetsLoading(false);
    }
  }

  async function uploadCompanyAsset(
    assetType: AssetType,
    file: File
  ) {
    if (file.size === 0 || file.size > 20 * 1024 * 1024) {
      setAssetMessage(
        "File must be larger than 0 and no bigger than 20 MB."
      );
      return;
    }

    setUploadingAsset(assetType);
    setAssetMessage("");

    try {
      const formData = new FormData();
      formData.append("asset_type", assetType);
      formData.append("file", file);

      const response = await fetch("/api/company-assets", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Company asset upload failed."
        );
      }

      await loadCompanyAssets();

      setAssetMessage(
        result.message || "Company asset uploaded successfully."
      );
    } catch (error) {
      setAssetMessage(
        error instanceof Error
          ? error.message
          : "Company asset upload failed."
      );
    } finally {
      setUploadingAsset("");
    }
  }

  async function deleteCompanyAsset(assetType: AssetType) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this company asset?"
    );

    if (!confirmed) return;

    setUploadingAsset(assetType);
    setAssetMessage("");

    try {
      const response = await fetch(
        `/api/company-assets?asset_type=${encodeURIComponent(assetType)}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to delete company asset."
        );
      }

      await loadCompanyAssets();

      setAssetMessage(
        result.message || "Company asset deleted successfully."
      );
    } catch (error) {
      setAssetMessage(
        error instanceof Error
          ? error.message
          : "Company asset deletion failed."
      );
    } finally {
      setUploadingAsset("");
    }
  }

  useEffect(() => {
    void loadCompanyInformation();
    void loadCompanyAssets();
  }, []);

  function getAsset(type: AssetType) {
    return assets.find((asset) => asset.asset_type === type);
  }

  return (
    <main className="company-workspace">
      <header className="company-topbar">
        <Link href="/dashboard" className="back-link">
          <ArrowLeft size={17} />
          Back to Executive Dashboard
        </Link>

        <span className="workspace-label">
          VANTAGE X GROUP LTD · ADMINISTRATION
        </span>
      </header>

      <div className="company-navigation">
        <Link href="/dashboard/website" className="back-link">
          <ArrowLeft size={16} />
          Back to Website Management
        </Link>
      </div>

      <section className="company-hero">
        <div className="hero-icon">
          <Building2 size={30} />
        </div>

        <p className="eyebrow">
          CORPORATE WEBSITE MANAGEMENT
        </p>

        <h1>Company Information</h1>

        <p>
          Manage the corporate identity, official company details,
          mission, vision and public-facing business information
          of VANTAGE X GROUP LTD.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="primary-action"
            onClick={() => setShowPreview((current) => !current)}
          >
            <Eye size={17} />
            {showPreview ? "Close Preview" : "Preview Information"}
          </button>

          <span className="draft-status">
            <ShieldCheck size={15} />
            Database managed · Publishing not connected
          </span>
        </div>
      </section>

      <section className="company-notice">
        <ShieldCheck size={21} />

        <div>
          <strong>Administrative protection</strong>
          <p>
            Changes are saved to the administration database.
            Publishing these changes to the public corporate
            website requires a separate publishing integration.
          </p>
        </div>
      </section>

      {showPreview && (
        <section className="company-preview">
          <div className="preview-heading">
            <div>
              <p className="eyebrow">
                CORPORATE PROFILE PREVIEW
              </p>
              <h2>{company.name}</h2>
              <h3>{company.division}</h3>
            </div>

            <button
              type="button"
              className="icon-action"
              onClick={() => setShowPreview(false)}
              aria-label="Close preview"
            >
              <X size={19} />
            </button>
          </div>

          <p className="preview-tagline">{company.tagline}</p>
          <p>{company.overview}</p>

          <div className="preview-grid">
            <div>
              <strong>Our Mission</strong>
              <p>{company.mission}</p>
            </div>

            <div>
              <strong>Our Vision</strong>
              <p>{company.vision}</p>
            </div>
          </div>

          <div>
            <strong>Our Values</strong>
            <p>{company.values}</p>
          </div>

          <div className="preview-contact">
            <p><strong>Founder:</strong> {company.founder}</p>
            <p><strong>Location:</strong> {company.location}</p>
            <p><strong>Email:</strong> {company.email}</p>
            <p><strong>Telephone:</strong> {company.phone}</p>
            <p><strong>Website:</strong> {company.website}</p>
          </div>
        </section>
      )}

      <section className="company-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CORPORATE IDENTITY</p>
            <h2>Official Company Details</h2>
            <p>
              Update the information displayed in your corporate profile.
            </p>
          </div>

          <Building2 size={25} />
        </div>

        {isLoading ? (
          <p className="asset-status">
            Loading company information...
          </p>
        ) : (
          <div className="form-grid">
            <label>
              Registered Business Name
              <input
                value={company.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Company name"
              />
            </label>

            <label>
              Business Division
              <input
                value={company.division}
                onChange={(e) => updateField("division", e.target.value)}
                placeholder="Business division"
              />
            </label>

            <label className="full-width">
              Corporate Tagline
              <input
                value={company.tagline}
                onChange={(e) => updateField("tagline", e.target.value)}
                placeholder="Company tagline"
              />
            </label>

            <label>
              Founder / Chief Executive Officer
              <input
                value={company.founder}
                onChange={(e) => updateField("founder", e.target.value)}
                placeholder="Founder name"
              />
            </label>

            <label>
              Headquarters / Location
              <input
                value={company.location}
                onChange={(e) => updateField("location", e.target.value)}
                placeholder="Company location"
              />
            </label>

            <label>
              Official Email Address
              <input
                type="email"
                value={company.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="Company email"
              />
            </label>

            <label>
              Official Telephone
              <input
                value={company.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="Telephone number"
              />
            </label>

            <label className="full-width">
              Corporate Website
              <input
                value={company.website}
                onChange={(e) => updateField("website", e.target.value)}
                placeholder="Website URL"
              />
            </label>

            <label className="full-width">
              Company Overview
              <textarea
                rows={6}
                value={company.overview}
                onChange={(e) => updateField("overview", e.target.value)}
                placeholder="Describe the company..."
              />
            </label>

            <label className="full-width">
              Mission Statement
              <textarea
                rows={4}
                value={company.mission}
                onChange={(e) => updateField("mission", e.target.value)}
              />
            </label>

            <label className="full-width">
              Vision Statement
              <textarea
                rows={4}
                value={company.vision}
                onChange={(e) => updateField("vision", e.target.value)}
              />
            </label>

            <label className="full-width">
              Core Corporate Values
              <textarea
                rows={3}
                value={company.values}
                onChange={(e) => updateField("values", e.target.value)}
              />
            </label>
          </div>
        )}
      </section>

      <section className="company-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CORPORATE MEDIA</p>
            <h2>Company Assets</h2>
            <p>
              Upload, replace and manage official corporate assets.
            </p>
          </div>

          <ImageIcon size={25} />
        </div>

        {assetsLoading && (
          <p className="asset-status">
            Loading corporate assets...
          </p>
        )}

        <div className="asset-grid">
          {assetDefinitions.map((definition) => {
            const asset = getAsset(definition.type);
            const isUploading =
              uploadingAsset === definition.type;

            return (
              <article className="asset-card" key={definition.type}>
                {definition.type === "company_logo" && (
                  <Building2 size={25} />
                )}

                {definition.type === "ceo_portrait" && (
                  <ImageIcon size={25} />
                )}

                {definition.type === "company_profile" && (
                  <FileText size={25} />
                )}

                <h3>{definition.title}</h3>
                <p>{definition.description}</p>

                
{asset && (
  <div className="asset-preview">
    <div className="asset-uploaded-indicator">
      <CheckCircle2 size={20} />
      <div>
        <strong>{definition.title} uploaded</strong>
        <p>{asset.file_name}</p>
      </div>
    </div>

    <a
      href={asset.public_url}
      target="_blank"
      rel="noopener noreferrer"
      className="asset-view-link"
    >
      <Eye size={15} />
      View Asset
      <ExternalLink size={13} />
    </a>
  </div>
)}
                
                    {definition.type !== "company_profile" ? (
                      <img
                        src={asset.public_url}
                        alt={definition.title}
                        className={
                          definition.type === "ceo_portrait"
                            ? "ceo-asset-image"
                            : "company-logo-image"
                        }
                      />
                    ) : (
                      <FileText size={35} />
                    )}

                    <strong>{asset.file_name}</strong>

                    <a
                      href={asset.public_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View asset <ExternalLink size={13} />
                    </a>
                  </div>
                )}

                {!asset && (
                  <span>
                    {assetsLoading
                      ? "Checking storage..."
                      : "No asset uploaded yet"}
                  </span>
                )}

                <label className="asset-upload-button">
                  {isUploading ? (
                    <>
                      <RefreshCw size={16} />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Upload size={16} />
                      {asset ? "Replace Asset" : "Upload Asset"}
                    </>
                  )}

                  <input
                    type="file"
                    accept={definition.accept}
                    disabled={isUploading || assetsLoading}
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file) {
                        void uploadCompanyAsset(definition.type, file);
                      }

                      e.target.value = "";
                    }}
                  />
                </label>

                {asset && (
                  <button
                    type="button"
                    className="asset-delete-button"
                    disabled={isUploading}
                    onClick={() => void deleteCompanyAsset(definition.type)}
                  >
                    <Trash2 size={15} />
                    Delete Asset
                  </button>
                )}
              </article>
            );
          })}
        </div>

        {assetMessage && (
          <p className="asset-status" role="status">
            {assetMessage}
          </p>
        )}

        <p className="asset-status">
          Maximum upload size: 20 MB per file. Images are accepted
          for the logo and CEO portrait. PDF is accepted for the
          company profile.
        </p>
      </section>

      <section className="company-bottom">
        <div className="company-save-status" role="status">
          <CheckCircle2 size={19} />
          <span>
            {isLoading
              ? "Loading company information..."
              : saveMessage ||
                "Company information is ready for review."}
          </span>
        </div>

        <div className="hero-actions">
          <button
            type="button"
            onClick={() => setShowPreview(true)}
            className="secondary-action"
          >
            <Eye size={17} />
            Review Company Profile
          </button>

          <button
            type="button"
            onClick={() => void saveCompanyInformation()}
            className="primary-action"
            disabled={isLoading || isSaving}
          >
            <Save size={17} />
            {isSaving ? "Saving..." : "Save Company Information"}
          </button>
        </div>
      </section>
    </main>
  );
}
          
