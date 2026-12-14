"use client";

import { useCallback, useEffect, useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Users,
  BriefcaseBusiness,
  FileText,
  Image as ImageIcon,
  Globe,
  History,
  ShieldCheck,
  Save,
  RefreshCw,
  Menu,
  X,
  Search,
  Plus,
  Upload,
  Download,
  Trash2,
  Eye,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import "./company-information.css";

type Section =
  | "overview"
  | "identity"
  | "leadership"
  | "divisions"
  | "profile"
  | "media"
  | "documents"
  | "publishing"
  | "history"
  | "governance";

type CompanyInformation = {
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
  publication_status: "draft" | "published";
};

type CompanyAsset = {
  id: string;
  asset_type:
    | "company_logo"
    | "ceo_portrait"
    | "company_profile";
  file_name: string;
  storage_path: string;
  public_url: string;
  mime_type: string;
  file_size: number;
  uploaded_by?: string;
  updated_at?: string;
};
  
const initialCompany: CompanyInformation = {
  name: "VANTAGE X GROUP LTD",
  division: "Estates & Co.",
  tagline: "Building Value. Creating Opportunities.",
  founder: "Abubakar Aliyu",
  location: "Kano State, Nigeria",
  email: "vantagexgroupltd@gmail.com",
  phone: "+2347084125531",
  website: "https://vantage-x-platform.vercel.app",
  overview: "",
  mission: "",
  vision: "",
  values: "",
  publication_status: "draft",
};

export default function CompanyInformationPage() {
  const [activeSection, setActiveSection] =
    useState<Section>("overview");

  const [company, setCompany] =
    useState<CompanyInformation>(initialCompany);
  const [assets, setAssets] = useState<CompanyAsset[]>([]);
const [assetsLoading, setAssetsLoading] = useState(false);
const [assetError, setAssetError] = useState("");
const [assetMessage, setAssetMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const updateCompany = (
    field: keyof CompanyInformation,
    value: string
  ) => {
    setCompany((previous) => ({
      ...previous,
      [field]: value,
    }));
  };
    const loadCompany = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/company-information");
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
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load company information."
      );
    } finally {
      setLoading(false);
    }
  }, []);

    const loadAssets = useCallback(async () => {
    setAssetsLoading(true);
    setAssetError("");

    try {
      const response = await fetch("/api/company-assets", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Unable to load company assets."
        );
      }

      setAssets(Array.isArray(data.assets) ? data.assets : []);
    } catch (err) {
      setAssetError(
        err instanceof Error
          ? err.message
          : "Unable to load company assets."
      );
    } finally {
      setAssetsLoading(false);
    }
  }, []);
  
  const uploadAsset = async (
  assetType: CompanyAsset["asset_type"],
  file: File
) => {
  setAssetError("");
  setAssetMessage("");

  const formData = new FormData();
  formData.append("asset_type", assetType);
  formData.append("file", file);

  try {
    const response = await fetch("/api/company-assets", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || "Asset upload failed."
      );
    }

    setAssetMessage(
      result.message || "Asset uploaded successfully."
    );

    await loadAssets();
  } catch (err) {
    setAssetError(
      err instanceof Error
        ? err.message
        : "Unable to upload file."
    );
  }
};

  const deleteAsset = async (
  assetType: CompanyAsset["asset_type"]
) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this company asset?"
  );

  if (!confirmed) return;

  setAssetError("");
  setAssetMessage("");

  try {
    const response = await fetch(
      `/api/company-assets?asset_type=${assetType}`,
      {
        method: "DELETE",
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error || "Unable to delete asset."
      );
    }

    setAssetMessage(
      result.message || "Asset deleted successfully."
    );

    await loadAssets();
  } catch (err) {
    setAssetError(
      err instanceof Error
        ? err.message
        : "Unable to delete asset."
    );
  }
};

  const renderAssetCard = (
  assetType: CompanyAsset["asset_type"],
  title: string,
  description: string,
  accept: string
) => {
  const asset = assets.find(
    (item) => item.asset_type === assetType
  );

  return (
    <article className="vx-media-card" key={assetType}>
      <ImageIcon size={30} />

      <h3>{title}</h3>
      <p>{description}</p>

      {asset ? (
        <div className="vx-asset-preview">
          {assetType === "company_profile" ? (
            <a
              href={asset.public_url}
              target="_blank"
              rel="noreferrer"
            >
              View company profile PDF
            </a>
          ) : (
            <img
              src={asset.public_url}
              alt={title}
              className="vx-asset-image"
            />
          )}

          <p>{asset.file_name}</p>

          <button
            type="button"
            className="vx-secondary"
            onClick={() => void deleteAsset(assetType)}
          >
            <Trash2 size={15} />
            Delete asset
          </button>
        </div>
      ) : (
        <p>No file uploaded yet.</p>
      )}

      <label className="vx-primary vx-upload-label">
        <Upload size={15} />
        {asset ? "Replace file" : "Upload file"}

        <input
          type="file"
          accept={accept}
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];

            if (file) {
              void uploadAsset(assetType, file);
            }

            event.target.value = "";
          }}
        />
      </label>
    </article>
  );
};
      const saveCompany = async (
    status: "draft" | "published"
  ) => {
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/company-information", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...company,
          publication_status: status,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to save company information."
        );
      }

      setCompany((previous) => ({
        ...previous,
        publication_status: status,
      }));

      setMessage(
        status === "published"
          ? "Company information published successfully."
          : "Draft saved successfully."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save changes."
      );
    } finally {
      setSaving(false);
    }
  };

  const navigateTo = (section: Section) => {
    setActiveSection(section);
    setSidebarOpen(false);
    setMessage("");
    setError("");
  };

  const navigation = [
    {
      title: "WORKSPACE",
      items: [
        { id: "overview", label: "Executive Overview", icon: LayoutDashboard },
        { id: "identity", label: "Corporate Identity", icon: Building2 },
        { id: "leadership", label: "Executive Leadership", icon: Users },
        { id: "divisions", label: "Business Divisions", icon: BriefcaseBusiness },
      ],
    },
    {
      title: "CONTENT MANAGEMENT",
      items: [
        { id: "profile", label: "Company Profile", icon: FileText },
        { id: "media", label: "Media Library", icon: ImageIcon },
        { id: "documents", label: "Documents", icon: Download },
        { id: "publishing", label: "Website Publishing", icon: Globe },
      ],
    },
    {
      title: "CONTROL CENTRE",
      items: [
        { id: "history", label: "Version History", icon: History },
        { id: "governance", label: "Governance & Audit", icon: ShieldCheck },
      ],
    },
  ] as const;

  const sectionTitles: Record<Section, string> = {
    overview: "Executive Overview",
    identity: "Corporate Identity",
    leadership: "Executive Leadership",
    divisions: "Business Divisions",
    profile: "Company Profile",
    media: "Media Library",
    documents: "Documents & Publications",
    publishing: "Website Publishing",
    history: "Version History",
    governance: "Governance & Audit",
  };
        const renderField = (
    label: string,
    field: keyof CompanyInformation,
    multiline = false
  ) => (
    <label className="vx-field">
      <span>{label}</span>

      {multiline ? (
        <textarea
          className="vx-textarea"
          rows={5}
          value={company[field]}
          onChange={(event) =>
            updateCompany(field, event.target.value)
          }
        />
      ) : (
        <input
          className="vx-input"
          value={company[field]}
          onChange={(event) =>
            updateCompany(field, event.target.value)
          }
        />
      )}
    </label>
  );

  return (
    <main className="vx-management">
      <aside
        className={`vx-sidebar ${sidebarOpen ? "open" : ""}`}
      >
        <div className="vx-brand">
          <div className="vx-brand-icon">VX</div>

          <div>
            <strong>VANTAGE X</strong>
            <small>SUPER ADMIN CENTRE</small>
          </div>

          <button
            className="vx-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="vx-sidebar-label">
          CORPORATE MANAGEMENT
        </div>

        {navigation.map((group) => (
          <section
            className="vx-nav-group"
            key={group.title}
          >
            <p>{group.title}</p>

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  className={
                    activeSection === item.id
                      ? "vx-nav-item active"
                      : "vx-nav-item"
                  }
                  onClick={() =>
                    navigateTo(item.id as Section)
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </section>
        ))}

        <div className="vx-sidebar-footer">
          <ShieldCheck size={17} />
          <span>Protected Administration</span>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="vx-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <section className="vx-main">
        <header className="vx-topbar">
          <button
            className="vx-menu"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <div>
            <span>VANTAGE X GROUP LTD</span>
            <h1>{sectionTitles[activeSection]}</h1>
          </div>

          <button
            className="vx-refresh"
            onClick={loadCompany}
            disabled={loading}
          >
            <RefreshCw size={17} />
            <span>Refresh</span>
          </button>
        </header>

        <div className="vx-content">
          {message && (
            <div className="vx-alert success">
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}

          {error && (
            <div className="vx-alert error">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {loading ? (
            <div className="vx-loading">
              <RefreshCw size={28} />
              <p>Loading company information...</p>
            </div>
          ) : (
            <>
                          {activeSection === "overview" && (
                <>
                  <div className="vx-welcome">
                    <div>
                      <span>MANAGEMENT DASHBOARD</span>
                      <h2>
                        Building Value. Creating Opportunities.
                      </h2>
                      <p>
                        Welcome to the central corporate
                        management workspace of VANTAGE X GROUP LTD.
                      </p>
                    </div>
                    <Building2 size={55} />
                  </div>

                  <div className="vx-stat-grid">
                    <article className="vx-stat-card">
                      <Building2 />
                      <span>Company</span>
                      <strong>VANTAGE X GROUP LTD</strong>
                    </article>

                    <article className="vx-stat-card">
                      <Users />
                      <span>Founder & CEO</span>
                      <strong>Abubakar Aliyu</strong>
                    </article>

                    <article className="vx-stat-card">
                      <Globe />
                      <span>Headquarters</span>
                      <strong>Kano State, Nigeria</strong>
                    </article>

                    <article className="vx-stat-card">
                      <ShieldCheck />
                      <span>Publication status</span>
                      <strong>
                        {company.publication_status.toUpperCase()}
                      </strong>
                    </article>
                  </div>

                  <div className="vx-panel">
                    <div className="vx-panel-heading">
                      <div>
                        <span>COMPANY MANAGEMENT</span>
                        <h2>Corporate information</h2>
                      </div>
                      <button
                        className="vx-primary"
                        onClick={() => navigateTo("identity")}
                      >
                        Manage identity
                      </button>
                    </div>

                    <p>
                      Maintain accurate company information,
                      official records and public-facing content.
                    </p>
                  </div>
                </>
              )}

              {activeSection === "identity" && (
                <div className="vx-panel">
                  <div className="vx-panel-heading">
                    <div>
                      <span>OFFICIAL COMPANY RECORD</span>
                      <h2>Corporate identity</h2>
                    </div>
                    <Building2 size={28} />
                  </div>

                  <div className="vx-form-grid">
                    {renderField("Company name", "name")}
                    {renderField("Business division", "division")}
                    {renderField("Official tagline", "tagline")}
                    {renderField("Founder / CEO", "founder")}
                    {renderField("Headquarters", "location")}
                    {renderField("Official email", "email")}
                    {renderField("Telephone", "phone")}
                    {renderField("Website", "website")}
                  </div>

                  <div className="vx-form-actions">
                    <button
                      className="vx-secondary"
                      onClick={loadCompany}
                    >
                      Cancel changes
                    </button>

                    <button
                      className="vx-primary"
                      onClick={() => saveCompany("draft")}
                      disabled={saving}
                    >
                      <Save size={17} />
                      Save draft
                    </button>

                    <button
                      className="vx-gold"
                      onClick={() => saveCompany("published")}
                      disabled={saving}
                    >
                      Publish
                    </button>
                  </div>
                </div>
              )} 
                           {activeSection === "profile" && (
                <div className="vx-panel">
                  <div className="vx-panel-heading">
                    <div>
                      <span>CORPORATE PRESENTATION</span>
                      <h2>Company profile</h2>
                    </div>
                    <FileText size={28} />
                  </div>

                  <div className="vx-form-grid single">
                    {renderField(
                      "Company overview",
                      "overview",
                      true
                    )}
                    {renderField("Our mission", "mission", true)}
                    {renderField("Our vision", "vision", true)}
                    {renderField("Our values", "values", true)}
                  </div>

                  <div className="vx-form-actions">
                    <button
                      className="vx-primary"
                      onClick={() => saveCompany("draft")}
                      disabled={saving}
                    >
                      <Save size={17} />
                      Save profile
                    </button>

                    <button
                      className="vx-gold"
                      onClick={() => saveCompany("published")}
                      disabled={saving}
                    >
                      Publish profile
                    </button>
                  </div>
                </div>
              )}

              {activeSection === "leadership" && (
                <div className="vx-panel">
                  <div className="vx-panel-heading">
                    <div>
                      <span>PEOPLE & LEADERSHIP</span>
                      <h2>Executive leadership</h2>
                    </div>
                    <Users size={28} />
                  </div>

                  <div className="vx-leader-card">
                    <div className="vx-leader-avatar">
                      AA
                    </div>

                    <div>
                      <span>FOUNDER & CHIEF EXECUTIVE OFFICER</span>
                      <h3>{company.founder}</h3>
                      <p>VANTAGE X GROUP LTD</p>
                    </div>
                  </div>

                  <p className="vx-note">
                    Executive records will be connected to the
                    existing company-leadership API in the
                    next implementation stage.
                  </p>
                </div>
              )}

              {activeSection === "divisions" && (
                <div className="vx-panel">
                  <div className="vx-panel-heading">
                    <div>
                      <span>BUSINESS STRUCTURE</span>
                      <h2>Business divisions</h2>
                    </div>
                    <BriefcaseBusiness size={28} />
                  </div>

                  <div className="vx-division-list">
                    {[
                      "Real Estate & Property Development",
                      "Investment & Business Development",
                      "Corporate Services",
                      "Strategic Partnerships",
                    ].map((name) => (
                      <article key={name}>
                        <Building2 size={22} />
                        <strong>{name}</strong>
                      </article>
                    ))}
                  </div>

                  <p className="vx-note">
                    These are the initial company divisions.
                    Database management will be connected
                    separately.
                  </p>
                </div>
              )} 

                {activeSection === "media" && (
  <div className="vx-panel">
    <div className="vx-panel-heading">
      <div>
        <span>BRAND ASSETS</span>
        <h2>Media library</h2>
      </div>
      <ImageIcon size={28} />
    </div>

    {assetMessage && (
      <div className="vx-alert success">
        {assetMessage}
      </div>
    )}

    {assetError && (
      <div className="vx-alert error">
        {assetError}
      </div>
    )}

    {assetsLoading ? (
      <div className="vx-loading">
        Loading company assets...
      </div>
    ) : (
      <div className="vx-media-grid">
        {renderAssetCard(
          "company_logo",
          "Company logo",
          "Official corporate identity artwork.",
          "image/png,image/jpeg,image/webp"
        )}

        {renderAssetCard(
          "ceo_portrait",
          "CEO portrait",
          "Founder and CEO profile photograph.",
          "image/png,image/jpeg,image/webp"
        )}

        {renderAssetCard(
          "company_profile",
          "Company profile",
          "Official company profile PDF document.",
          "application/pdf"
        )}
      </div>
    )}
  </div>
)}

                  <p className="vx-note">
                    These asset categories match the existing
                    company-assets API. Upload and deletion
                    controls will be added in the integration stage.
                  </p>
                </div>
              )}

              {activeSection === "documents" && (
                <div className="vx-panel">
                  <div className="vx-panel-heading">
                    <div>
                      <span>CORPORATE RECORDS</span>
                      <h2>Documents & publications</h2>
                    </div>
                    <FileText size={28} />
                  </div>

                  <div className="vx-empty-state">
                    <FileText size={38} />
                    <h3>Corporate document library</h3>
                    <p>
                      Manage company reports, official documents,
                      presentations and publications.
                    </p>
                  </div>
                </div>
              )}

              {activeSection === "publishing" && (
                <div className="vx-panel">
                  <div className="vx-panel-heading">
                    <div>
                      <span>PUBLIC WEBSITE</span>
                      <h2>Website publishing</h2>
                    </div>
                    <Globe size={28} />
                  </div>

                  <div className="vx-publication-status">
                    <div>
                      <span>Company information status</span>
                      <strong>
                        {company.publication_status.toUpperCase()}
                      </strong>
                    </div>

                    <div className="vx-status-actions">
                      <button
                        className="vx-primary"
                        onClick={() => saveCompany("draft")}
                        disabled={saving}
                      >
                        Save draft
                      </button>

                      <button
                        className="vx-gold"
                        onClick={() => saveCompany("published")}
                        disabled={saving}
                      >
                        Publish to website
                      </button>
                    </div>
                  </div>
                </div>
              )}
                          {activeSection === "history" && (
                <div className="vx-panel">
                  <div className="vx-panel-heading">
                    <div>
                      <span>RECORD MANAGEMENT</span>
                      <h2>Version history</h2>
                    </div>
                    <History size={28} />
                  </div>

                  <div className="vx-empty-state">
                    <History size={38} />
                    <h3>Company information history</h3>
                    <p>
                      Review previous company information
                      versions and publication records.
                    </p>
                  </div>
                </div>
              )}

              {activeSection === "governance" && (
                <div className="vx-panel">
                  <div className="vx-panel-heading">
                    <div>
                      <span>SECURITY & ACCOUNTABILITY</span>
                      <h2>Governance and audit</h2>
                    </div>
                    <ShieldCheck size={28} />
                  </div>

                  <div className="vx-governance-card">
                    <ShieldCheck size={32} />
                    <div>
                      <h3>Protected administration</h3>
                      <p>
                        This workspace uses the existing
                        Super Admin authorization system.
                      </p>
                    </div>
                  </div>

                  <div className="vx-governance-card">
                    <CheckCircle2 size={32} />
                    <div>
                      <h3>Corporate data protection</h3>
                      <p>
                        Existing database records and access
                        controls are retained.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <footer className="vx-footer">
          <strong>VANTAGE X GROUP LTD</strong>
          <span>Corporate Management Centre</span>
        </footer>
      </section>
    </main>
  );
}  
