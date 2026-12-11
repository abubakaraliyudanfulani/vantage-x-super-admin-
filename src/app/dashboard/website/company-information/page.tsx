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
  public_url: string;
  mime_type: string;
  file_size: number;
};

export default function CompanyInformationPage() {
  const [company, setCompany] = useState(initialCompany);
  const [showPreview, setShowPreview] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
const [isSaving, setIsSaving] = useState(false);
const [saveMessage, setSaveMessage] = useState("");

const [assets, setAssets] = useState<CompanyAsset[]>([]);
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

  useEffect(() => {
  async function loadCompanyInformation() {
    try {
      const response = await fetch("/api/company-information");
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to load company information.");
      }

      if (result.company) {
        setCompany({
          ...initialCompany,
          ...result.company,
        });
      }
    } catch (error) {
      setSaveMessage(
        error instanceof Error ? error.message : "Unable to load information."
      );
    } finally {
      setIsLoading(false);
    }
  }

    loadCompanyAssets();
  loadCompanyInformation();
}, []);

async function saveCompanyInformation() {
  setIsSaving(true);
  setSaveMessage("");

async function loadCompanyAssets() {
  try {
    const response = await fetch("/api/company-assets");
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Unable to load company assets.");
    }

    setAssets(result.assets || []);
  } catch (error) {
    setAssetMessage(
      error instanceof Error ? error.message : "Unable to load assets."
    );
  }
}

async function uploadCompanyAsset(
  assetType: CompanyAsset["asset_type"],
  file: File
) {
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
      throw new Error(result.error || "Asset upload failed.");
    }

    await loadCompanyAssets();
    setAssetMessage(result.message || "Asset uploaded successfully.");
  } catch (error) {
    setAssetMessage(
      error instanceof Error ? error.message : "Asset upload failed."
    );
  } finally {
    setUploadingAsset("");
  }
}
  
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
      throw new Error(result.error || "Unable to save company information.");
    }

    setCompany({
      ...initialCompany,
      ...result.company,
    });

    setSaveMessage("Company information saved successfully.");
  } catch (error) {
    setSaveMessage(
      error instanceof Error ? error.message : "An unexpected error occurred."
    );
  } finally {
    setIsSaving(false);
  }
}
  return (
    <main className="company-workspace">
      <header className="company-topbar">
        <Link href="/dashboard/website" className="back-link">
          <ArrowLeft size={17} />
          Back to Website Management
        </Link>
        <span className="workspace-label">
          VANTAGE X GROUP LTD · ADMINISTRATION
        </span>
      </header>

      <section className="company-hero">
        <div className="hero-icon">
          <Building2 size={30} />
        </div>
        <p className="eyebrow">CORPORATE WEBSITE MANAGEMENT</p>
        <h1>Company Information</h1>
        <p>
          Manage the corporate identity, official company details,
          mission, vision and public-facing business information
          of VANTAGE X GROUP LTD.
        </p>

        <div className="hero-actions">
          <button
            className="primary-action"
            onClick={() => setShowPreview(!showPreview)}
          >
            <Eye size={17} />
            {showPreview ? "Close Preview" : "Preview Information"}
          </button>
          <span className="draft-status">
            <ShieldCheck size={15} />
            Local draft · Not published
          </span>
        </div>
      </section>

      <section className="company-notice">
        <ShieldCheck size={21} />
        <div>
          <strong>Administrative protection</strong>
          <p>
            Changes made here are temporary previews. They do not
            update the public website until a verified saving and
            publishing connection is implemented.
          </p>
        </div>
      </section>

      {showPreview && (
        <section className="company-preview">
          <p className="eyebrow">PUBLIC INFORMATION PREVIEW</p>
          <h2>{company.name}</h2>
          <h3>{company.division}</h3>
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
        </section>
      )}
      
      <section className="company-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CORPORATE IDENTITY</p>
            <h2>Official Company Details</h2>
            <p>Update the information displayed in your corporate profile.</p>
          </div>
          <Building2 size={25} />
        </div>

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
      </section>

      <section className="company-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CORPORATE MEDIA</p>
            <h2>Company Assets</h2>
            <p>Prepare the visual identity and official documents area.</p>
          </div>
          <ImageIcon size={25} />
        </div>

        <div className="asset-grid">
          <div className="asset-card">
            <Building2 size={25} />
            <h3>Company Logo</h3>
            <p>Logo management will be connected after storage is verified.</p>
            <span>Storage integration pending</span>
          </div>

          <div className="asset-card">
            <ImageIcon size={25} />
            <h3>CEO Portrait</h3>
            <p>Prepare the official founder photograph for the website.</p>
            <span>Storage integration pending</span>
          </div>

          <div className="asset-card">
            <FileText size={25} />
            <h3>Company Profile</h3>
            <p>Prepare the official corporate profile document.</p>
            <span>Document integration pending</span>
          </div>
        </div>
      </section>

      
      
<section className="company-bottom">
  <div>
    <CheckCircle2 size={19} />
    <span>
      {isLoading
        ? "Loading company information..."
        : saveMessage || "Your company information is ready for review."}
    </span>
  </div>

  <div className="hero-actions">
    <button
      type="button"
      onClick={() => setShowPreview(true)}
      className="primary-action"
    >
      <Eye size={17} />
      Review Company Profile
    </button>

    <button
      type="button"
      onClick={saveCompanyInformation}
      className="primary-action"
      disabled={isLoading || isSaving}
    >
      <CheckCircle2 size={17} />
      {isSaving ? "Saving..." : "Save Company Information"}
    </button>
  </div>
</section>
      
    </main>
  );
}
