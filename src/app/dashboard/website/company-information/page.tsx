
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  LayoutDashboard,
  Globe,
  Eye,
  ShieldCheck,
  FileText,
  Image as ImageIcon,
  Users,
  History,
  Settings,
  CheckCircle2,
  Upload,
  RefreshCw,
  ExternalLink,
  Trash2,
  Save,
  X,
  Plus,
  Search,
  ChevronRight,
  Menu,
  Send,
  Clock,
  AlertCircle,
  BriefcaseBusiness,
  Target,
  Award,
  Activity,
  Download,
  Archive,
  RotateCcw,
} from "lucide-react";

type PublicationStatus = "draft" | "published";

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
  publication_status?: PublicationStatus;
};

type AssetType =
  | "company_logo"
  | "ceo_portrait"
  | "company_profile";

type CompanyAsset = {
  id: string;
  asset_type: AssetType;
  file_name: string;
  storage_path: string;
  public_url: string;
  mime_type: string;
  file_size: number;
};

type WorkspaceSection =
  | "overview"
  | "identity"
  | "leadership"
  | "profile"
  | "media"
  | "documents"
  | "publishing"
  | "history"
  | "governance";

const initialCompany: CompanyInformation = {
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
  publication_status: "draft",
};

const navigationGroups = [
  {
    title: "CORPORATE MANAGEMENT",
    items: [
      { id: "overview", label: "Executive Overview", icon: LayoutDashboard },
      { id: "identity", label: "Corporate Identity", icon: Building2 },
      { id: "leadership", label: "Executive Leadership", icon: Users },
      { id: "profile", label: "Company Profile Builder", icon: BriefcaseBusiness },
    ],
  },
  {
    title: "CORPORATE RESOURCES",
    items: [
      { id: "media", label: "Media Library", icon: ImageIcon },
      { id: "documents", label: "Documents & Publications", icon: FileText },
    ],
  },
  {
    title: "PUBLISHING & CONTROL",
    items: [
      { id: "publishing", label: "Website Publishing", icon: Globe },
      { id: "history", label: "Version History", icon: History },
      { id: "governance", label: "Governance & Activity", icon: ShieldCheck },
    ],
  },
] as const;

const assetDefinitions: {
  type: AssetType;
  title: string;
  description: string;
  accept: string;
}[] = [
  {
    type: "company_logo",
    title: "Company Logo",
    description: "Official VANTAGE X corporate identity.",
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
    description: "Official corporate profile document.",
    accept: "application/pdf",
  },
];

export default function CompanyInformationPage() {
  const [activeSection, setActiveSection] =
    useState<WorkspaceSection>("overview");

  const [company, setCompany] =
    useState<CompanyInformation>(initialCompany);

  const [publicationStatus, setPublicationStatus] =
    useState<PublicationStatus>("draft");

  const [assets, setAssets] = useState<CompanyAsset[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [assetsLoading, setAssetsLoading] = useState(true);
  const [uploadingAsset, setUploadingAsset] = useState("");

  const [saveMessage, setSaveMessage] = useState("");
  const [assetMessage, setAssetMessage] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const loadCompanyInformation = useCallback(async () => {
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

        setPublicationStatus(
          result.company.publication_status === "published"
            ? "published"
            : "draft"
        );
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
  }, []);

  const loadCompanyAssets = useCallback(async () => {
    setAssetsLoading(true);

    try {
      const response = await fetch("/api/company-assets", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to load corporate assets."
        );
      }

      setAssets(result.assets || []);
    } catch (error) {
      setAssetMessage(
        error instanceof Error
          ? error.message
          : "Unable to load corporate assets."
      );
    } finally {
      setAssetsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCompanyInformation();
    void loadCompanyAssets();
  }, [loadCompanyInformation, loadCompanyAssets]);

  function updateField(
    field: keyof CompanyInformation,
    value: string
  ) {
    setCompany((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function saveCompanyInformation(
    nextStatus?: PublicationStatus
  ) {
    setIsSaving(true);
    setSaveMessage("");

    const statusToSave = nextStatus || publicationStatus;

    try {
      const response = await fetch("/api/company-information", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...company,
          publication_status: statusToSave,
        }),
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

      setPublicationStatus(statusToSave);

      setSaveMessage(
        statusToSave === "published"
          ? "Company information published successfully."
          : "Company information saved as a draft."
      );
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
          result.error || "Corporate asset upload failed."
        );
      }

      await loadCompanyAssets();

      setAssetMessage(
        result.message || "Corporate asset uploaded successfully."
      );
    } catch (error) {
      setAssetMessage(
        error instanceof Error
          ? error.message
          : "Corporate asset upload failed."
      );
    } finally {
      setUploadingAsset("");
    }
  }

  async function deleteCompanyAsset(assetType: AssetType) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this corporate asset?"
    );

    if (!confirmed) return;

    setUploadingAsset(assetType);
    setAssetMessage("");

    try {
      const response = await fetch(
        `/api/company-assets?asset_type=${encodeURIComponent(assetType)}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to delete corporate asset."
        );
      }

      await loadCompanyAssets();

      setAssetMessage(
        result.message || "Corporate asset deleted successfully."
      );
    } catch (error) {
      setAssetMessage(
        error instanceof Error
          ? error.message
          : "Corporate asset deletion failed."
      );
    } finally {
      setUploadingAsset("");
    }
  }

  function getAsset(type: AssetType) {
    return assets.find((asset) => asset.asset_type === type);
  }

  function formatFileSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function navigateTo(section: WorkspaceSection) {
    setActiveSection(section);
    setMobileMenuOpen(false);
    setShowPreview(false);
  }

  
  return (
    <main className="vx-corporate-admin">
      <aside className={`vx-sidebar ${mobileMenuOpen ? "open" : ""}`}>
        <div className="vx-brand">
          <div className="vx-brand-symbol">
            <Building2 size={25} />
          </div>
          <div>
            <strong>VANTAGE X</strong>
            <span>CORPORATE CENTRE</span>
          </div>
          <button
            type="button"
            className="vx-mobile-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="vx-sidebar-label">ADMINISTRATION</div>

        {navigationGroups.map((group) => (
          <div className="vx-nav-group" key={group.title}>
            <p>{group.title}</p>

            {group.items.map((item) => {
              const Icon = item.icon;
              const selected = activeSection === item.id;

              return (
                <button
                  type="button"
                  key={item.id}
                  className={`vx-nav-item ${selected ? "active" : ""}`}
                  onClick={() => navigateTo(item.id)}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                  {selected && <ChevronRight size={16} />}
                </button>
              );
            })}
          </div>
        ))}

        <div className="vx-sidebar-footer">
          <ShieldCheck size={18} />
          <div>
            <strong>Protected Workspace</strong>
            <span>Executive administration</span>
          </div>
        </div>
      </aside>

      {mobileMenuOpen && (
        <button
          type="button"
          className="vx-sidebar-overlay"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close menu"
        />
      )}

      <section className="vx-main">
        <header className="vx-header">
          <div className="vx-header-left">
            <button
              type="button"
              className="vx-menu-button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>

            <div>
              <Link href="/dashboard" className="vx-back-link">
                <ArrowLeft size={15} />
                Executive Dashboard
              </Link>
              <span className="vx-header-caption">
                VANTAGE X GROUP LTD / CORPORATE MANAGEMENT
              </span>
            </div>
          </div>

          <div className="vx-header-right">
            <span className="vx-security-indicator">
              <span />
              SECURE WORKSPACE
            </span>
          </div>
        </header>

        <div className="vx-content">
          <div className="vx-page-heading">
            <div>
              <p className="vx-eyebrow">
                BUILDING VALUE. CREATING OPPORTUNITIES.
              </p>
              <h1>Corporate Management Centre</h1>
              <p>
                Manage the identity, leadership, corporate profile,
                official media and public presentation of VANTAGE X GROUP LTD.
              </p>
            </div>

            <div className="vx-heading-actions">
              <button
                type="button"
                className="vx-button vx-button-outline"
                onClick={() => setShowPreview(true)}
              >
                <Eye size={17} />
                Preview
              </button>

              <button
                type="button"
                className="vx-button vx-button-primary"
                onClick={() => void saveCompanyInformation()}
                disabled={isSaving || isLoading}
              >
                <Save size={17} />
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>

          {saveMessage && (
            <div className="vx-message" role="status">
              <CheckCircle2 size={18} />
              {saveMessage}
            </div>
          )}

          {activeSection === "overview" && (
            <>
              <section className="vx-welcome-panel">
                <div>
                  <span className="vx-panel-kicker">
                    EXECUTIVE WORKSPACE
                  </span>
                  <h2>
                    Corporate identity.
                    <br />
                    <span>Professionally managed.</span>
                  </h2>
                  <p>
                    One central environment for maintaining the
                    official identity and public-facing information
                    of your organisation.
                  </p>
                </div>

                <div className="vx-welcome-icon">
                  <Building2 size={72} strokeWidth={1} />
                </div>
              </section>

              <div className="vx-stat-grid">
                <article className="vx-stat-card">
                  <span className="vx-stat-icon">
                    <Building2 size={20} />
                  </span>
                  <p>Corporate Identity</p>
                  <strong>
                    {company.name ? "Configured" : "Incomplete"}
                  </strong>
                  <small>Official company information</small>
                </article>

                <article className="vx-stat-card">
                  <span className="vx-stat-icon">
                    <ImageIcon size={20} />
                  </span>
                  <p>Corporate Assets</p>
                  <strong>{assets.length} / 3</strong>
                  <small>Registered media assets</small>
                </article>

                <article className="vx-stat-card">
                  <span className="vx-stat-icon">
                    <Globe size={20} />
                  </span>
                  <p>Publication Status</p>
                  <strong>
                    {publicationStatus === "published"
                      ? "Published"
                      : "Draft"}
                  </strong>
                  <small>Company information status</small>
                </article>

                <article className="vx-stat-card">
                  <span className="vx-stat-icon">
                    <ShieldCheck size={20} />
                  </span>
                  <p>Administration</p>
                  <strong>Protected</strong>
                  <small>Executive access required</small>
                </article>
              </div>

              <section className="vx-panel">
                <div className="vx-panel-heading">
                  <div>
                    <p className="vx-eyebrow">MANAGEMENT SHORTCUTS</p>
                    <h2>Corporate Operations</h2>
                  </div>
                  <Activity size={23} />
                </div>

                <div className="vx-shortcut-grid">
                  <button
                    type="button"
                    onClick={() => navigateTo("identity")}
                    className="vx-shortcut"
                  >
                    <Building2 size={23} />
                    <strong>Company Identity</strong>
                    <span>Manage official company details.</span>
                    <ChevronRight size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo("leadership")}
                    className="vx-shortcut"
                  >
                    <Users size={23} />
                    <strong>Executive Leadership</strong>
                    <span>Manage leadership information.</span>
                    <ChevronRight size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo("media")}
                    className="vx-shortcut"
                  >
                    <ImageIcon size={23} />
                    <strong>Corporate Media</strong>
                    <span>Manage company photographs and logo.</span>
                    <ChevronRight size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo("publishing")}
                    className="vx-shortcut"
                  >
                    <Globe size={23} />
                    <strong>Website Publishing</strong>
                    <span>Review publication controls.</span>
                    <ChevronRight size={17} />
                  </button>
                </div>
              </section>

              <section className="vx-panel">
                <div className="vx-panel-heading">
                  <div>
                    <p className="vx-eyebrow">CORPORATE PROFILE</p>
                    <h2>Official Company Information</h2>
                  </div>
                  <button
                    type="button"
                    className="vx-text-button"
                    onClick={() => navigateTo("identity")}
                  >
                    Manage <ChevronRight size={15} />
                  </button>
                </div>

                <div className="vx-information-grid">
                  <div>
                    <span>Registered Name</span>
                    <strong>{company.name}</strong>
                  </div>
                  <div>
                    <span>Business Division</span>
                    <strong>{company.division}</strong>
                  </div>
                  <div>
                    <span>Founder / CEO</span>
                    <strong>{company.founder}</strong>
                  </div>
                  <div>
                    <span>Headquarters</span>
                    <strong>{company.location}</strong>
                  </div>
                  <div>
                    <span>Official Email</span>
                    <strong>{company.email}</strong>
                  </div>
                  <div>
                    <span>Official Telephone</span>
                    <strong>{company.phone}</strong>
                  </div>
                </div>
              </section>
            </>
          )}

          {activeSection === "identity" && (
            <section className="vx-panel">
              <div className="vx-panel-heading">
                <div>
                  <p className="vx-eyebrow">CORPORATE IDENTITY</p>
                  <h2>Official Company Details</h2>
                  <p>
                    Maintain the authoritative corporate information
                    used across the public website.
                  </p>
                </div>
                <Building2 size={25} />
              </div>

              {isLoading ? (
                <p className="vx-muted">Loading company information...</p>
              ) : (
                <div className="vx-form-grid">
                  <label>
                    Registered Business Name
                    <input
                      value={company.name}
                      onChange={(e) => updateField("name", e.target.value)}
                    />
                  </label>

                  <label>
                    Business Division
                    <input
                      value={company.division}
                      onChange={(e) => updateField("division", e.target.value)}
                    />
                  </label>

                  <label className="full">
                    Corporate Tagline
                    <input
                      value={company.tagline}
                      onChange={(e) => updateField("tagline", e.target.value)}
                    />
                  </label>

                  <label>
                    Founder / Chief Executive Officer
                    <input
                      value={company.founder}
                      onChange={(e) => updateField("founder", e.target.value)}
                    />
                  </label>

                  <label>
                    Headquarters / Location
                    <input
                      value={company.location}
                      onChange={(e) => updateField("location", e.target.value)}
                    />
                  </label>

                  <label>
                    Official Email Address
                    <input
                      type="email"
                      value={company.email}
                      onChange={(e) => updateField("email", e.target.value)}
                    />
                  </label>

                  <label>
                    Official Telephone
                    <input
                      value={company.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                    />
                  </label>

                  <label className="full">
                    Corporate Website
                    <input
                      value={company.website}
                      onChange={(e) => updateField("website", e.target.value)}
                    />
                  </label>

                  <label className="full">
                    Company Overview
                    <textarea
                      rows={6}
                      value={company.overview}
                      onChange={(e) => updateField("overview", e.target.value)}
                    />
                  </label>

                  <label className="full">
                    Mission Statement
                    <textarea
                      rows={4}
                      value={company.mission}
                      onChange={(e) => updateField("mission", e.target.value)}
                    />
                  </label>

                  <label className="full">
                    Vision Statement
                    <textarea
                      rows={4}
                      value={company.vision}
                      onChange={(e) => updateField("vision", e.target.value)}
                    />
                  </label>

                  <label className="full">
                    Core Corporate Values
                    <textarea
                      rows={3}
                      value={company.values}
                      onChange={(e) => updateField("values", e.target.value)}
                    />
                  </label>
                </div>
              )}

              <div className="vx-form-footer">
                <span>
                  <ShieldCheck size={16} />
                  Changes are saved through the protected administration API.
                </span>

                <button
                  type="button"
                  className="vx-button vx-button-primary"
                  onClick={() => void saveCompanyInformation()}
                  disabled={isSaving || isLoading}
                >
                  <Save size={17} />
                  {isSaving ? "Saving..." : "Save Corporate Identity"}
                </button>
              </div>
            </section>
          
          )}

          {activeSection === "leadership" && (
            <section className="vx-panel">
              <div className="vx-panel-heading">
                <div>
                  <p className="vx-eyebrow">EXECUTIVE GOVERNANCE</p>
                  <h2>Leadership Management</h2>
                  <p>
                    Manage the people responsible for the leadership
                    and strategic direction of VANTAGE X GROUP LTD.
                  </p>
                </div>
                <Users size={26} />
              </div>

              <div className="vx-leader-card">
                <div className="vx-leader-avatar">
                  {getAsset("ceo_portrait") ? (
                    <img
                      src={getAsset("ceo_portrait")?.public_url}
                      alt="Founder and CEO portrait"
                    />
                  ) : (
                    <Users size={38} />
                  )}
                </div>

                <div className="vx-leader-details">
                  <span>FOUNDER & CHIEF EXECUTIVE OFFICER</span>
                  <h3>{company.founder}</h3>
                  <p>
                    Founder and executive leadership of
                    VANTAGE X GROUP LTD.
                  </p>
                  <small>{company.email}</small>
                </div>

                <span className="vx-status-pill">Executive</span>
              </div>

              <div className="vx-notice">
                <ShieldCheck size={20} />
                <div>
                  <strong>Leadership records</strong>
                  <p>
                    The executive leadership database is separate
                    from the main company information record.
                    Additional executive records should be managed
                    through the dedicated leadership interface
                    once its API connection is verified.
                  </p>
                </div>
              </div>
            </section>
          )}

          {activeSection === "profile" && (
            <section className="vx-panel">
              <div className="vx-panel-heading">
                <div>
                  <p className="vx-eyebrow">CORPORATE PRESENTATION</p>
                  <h2>Company Profile Builder</h2>
                  <p>
                    Review the information that forms the foundation
                    of your official company profile.
                  </p>
                </div>
                <BriefcaseBusiness size={26} />
              </div>

              <div className="vx-profile-preview">
                <div className="vx-profile-brand">
                  {getAsset("company_logo") ? (
                    <img
                      src={getAsset("company_logo")?.public_url}
                      alt="VANTAGE X company logo"
                    />
                  ) : (
                    <Building2 size={35} />
                  )}

                  <div>
                    <strong>{company.name}</strong>
                    <span>{company.division}</span>
                  </div>
                </div>

                <p className="vx-profile-tagline">{company.tagline}</p>

                <h3>About the Company</h3>
                <p>{company.overview}</p>

                <div className="vx-profile-columns">
                  <div>
                    <Target size={22} />
                    <h4>Our Mission</h4>
                    <p>{company.mission}</p>
                  </div>

                  <div>
                    <Award size={22} />
                    <h4>Our Vision</h4>
                    <p>{company.vision}</p>
                  </div>
                </div>

                <h3>Our Corporate Values</h3>
                <p>{company.values}</p>
              </div>

              <div className="vx-notice">
                <FileText size={20} />
                <div>
                  <strong>Full corporate profile</strong>
                  <p>
                    The complete company profile should include
                    corporate history, business divisions, services,
                    strategy, leadership, governance, partnerships
                    and future ambitions. These additional sections
                    require their own structured content records.
                  </p>
                </div>
              </div>
            </section>
          )}

          {activeSection === "media" && (
            <section className="vx-panel">
              <div className="vx-panel-heading">
                <div>
                  <p className="vx-eyebrow">CORPORATE RESOURCES</p>
                  <h2>Corporate Media Library</h2>
                  <p>
                    Manage official company photographs, branding
                    and corporate documents.
                  </p>
                </div>
                <ImageIcon size={26} />
              </div>

              {assetsLoading ? (
                <p className="vx-muted">Loading corporate assets...</p>
              ) : (
                <div className="vx-media-grid">
                  {assetDefinitions.map((definition) => {
                    const asset = getAsset(definition.type);
                    const busy = uploadingAsset === definition.type;

                    return (
                      <article className="vx-media-card" key={definition.type}>
                        <div className="vx-media-card-icon">
                          {definition.type === "company_logo" && (
                            <Building2 size={26} />
                          )}
                          {definition.type === "ceo_portrait" && (
                            <Users size={26} />
                          )}
                          {definition.type === "company_profile" && (
                            <FileText size={26} />
                          )}
                        </div>

                        <h3>{definition.title}</h3>
                        <p>{definition.description}</p>

                        {asset ? (
                          <div className="vx-asset-details">
                            <CheckCircle2 size={18} />
                            <div>
                              <strong>{asset.file_name}</strong>
                              <span>{formatFileSize(asset.file_size)}</span>
                            </div>
                          </div>
                        ) : (
                          <span className="vx-muted">
                            No asset uploaded
                          </span>
                        )}

                        {asset && (
                          <a
                            href={asset.public_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="vx-text-button"
                          >
                            <Eye size={15} />
                            View Asset
                            <ExternalLink size={13} />
                          </a>
                        )}

                        <label className="vx-button vx-button-outline vx-upload-button">
                          <Upload size={16} />
                          {busy
                            ? "Uploading..."
                            : asset
                              ? "Replace Asset"
                              : "Upload Asset"}

                          <input
                            type="file"
                            accept={definition.accept}
                            hidden
                            disabled={busy}
                            onChange={(event) => {
                              const file = event.target.files?.[0];

                              if (file) {
                                void uploadCompanyAsset(
                                  definition.type,
                                  file
                                );
                              }

                              event.target.value = "";
                            }}
                          />
                        </label>

                        {asset && (
                          <button
                            type="button"
                            className="vx-delete-button"
                            disabled={busy}
                            onClick={() =>
                              void deleteCompanyAsset(definition.type)
                            }
                          >
                            <Trash2 size={15} />
                            Delete Asset
                          </button>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}

              {assetMessage && (
                <div className="vx-message" role="status">
                  <AlertCircle size={18} />
                  {assetMessage}
                </div>
              )}

              <p className="vx-muted">
                Maximum upload size: 20 MB per asset.
                Images are accepted for logos and portraits.
                PDF is accepted for the company profile.
              </p>
            </section>
          )}

          {activeSection === "documents" && (
            <section className="vx-panel">
              <div className="vx-panel-heading">
                <div>
                  <p className="vx-eyebrow">OFFICIAL RECORDS</p>
                  <h2>Documents & Publications</h2>
                  <p>
                    Access the official company profile and
                    corporate publication resources.
                  </p>
                </div>
                <FileText size={26} />
              </div>

              {getAsset("company_profile") ? (
                <div className="vx-document-card">
                  <FileText size={32} />
                  <div>
                    <strong>
                      {getAsset("company_profile")?.file_name}
                    </strong>
                    <span>
                      PDF ·{" "}
                      {formatFileSize(
                        getAsset("company_profile")?.file_size || 0
                      )}
                    </span>
                  </div>

                  <a
                    href={getAsset("company_profile")?.public_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vx-button vx-button-outline"
                  >
                    <Download size={16} />
                    Open Document
                  </a>
                </div>
              ) : (
                <div className="vx-empty-state">
                  <FileText size={36} />
                  <h3>No company profile uploaded</h3>
                  <p>
                    Upload the official corporate profile PDF
                    through the Media Library.
                  </p>
                  <button
                    type="button"
                    className="vx-button vx-button-primary"
                    onClick={() => navigateTo("media")}
                  >
                    <Upload size={16} />
                    Open Media Library
                  </button>
                </div>
              )}

              <div className="vx-notice">
                <ShieldCheck size={20} />
                <div>
                  <strong>Document management</strong>
                  <p>
                    Additional document categories, approval
                    workflows and document version controls
                    require their dedicated document records.
                  </p>
                </div>
              </div>
            </section>
          )}

          {activeSection === "publishing" && (
            <section className="vx-panel">
              <div className="vx-panel-heading">
                <div>
                  <p className="vx-eyebrow">PUBLIC WEBSITE CONTROL</p>
                  <h2>Website Publishing</h2>
                  <p>
                    Control the publication state of official
                    company information.
                  </p>
                </div>
                <Globe size={26} />
              </div>

              <div className="vx-publishing-status">
                <div>
                  <span>Current publication status</span>
                  <strong>
                    {publicationStatus === "published"
                      ? "Published"
                      : "Draft"}
                  </strong>
                </div>

                <span
                  className={`vx-status-pill ${
                    publicationStatus === "published"
                      ? "published"
                      : "draft"
                  }`}
                >
                  {publicationStatus.toUpperCase()}
                </span>
              </div>

              <div className="vx-publish-actions">
                <button
                  type="button"
                  className="vx-button vx-button-outline"
                  onClick={() => setShowPreview(true)}
                >
                  <Eye size={17} />
                  Review Before Publishing
                </button>

                <button
                  type="button"
                  className="vx-button vx-button-primary"
                  disabled={isSaving || isLoading}
                  onClick={() => {
                    const confirmed = window.confirm(
                      "Publish the current company information? This will make it available to public website visitors if the publishing API and public website connection are configured."
                    );

                    if (confirmed) {
                      void saveCompanyInformation("published");
                    }
                  }}
                >
                  <Send size={17} />
                  {isSaving ? "Publishing..." : "Publish Information"}
                </button>
              </div>

              <button
                type="button"
                className="vx-button vx-button-outline"
                disabled={isSaving || isLoading}
                onClick={() => {
                  const confirmed = window.confirm(
                    "Return company information to draft status?"
                  );

                  if (confirmed) {
                    void saveCompanyInformation("draft");
                  }
                }}
              >
                <Archive size={16} />
                Move Back to Draft
              </button>

              <div className="vx-notice">
                <ShieldCheck size={20} />
                <div>
                  <strong>Publishing connection verification</strong>
                  <p>
                    Publication status is submitted through the
                    company information API. The API must explicitly
                    permit publication_status updates, and the public
                    website must be configured to retrieve published
                    records before this workflow is considered live.
                  </p>
                </div>
              </div>
            </section>
          )}

          {activeSection === "history" && (
            <section className="vx-panel">
              <div className="vx-panel-heading">
                <div>
                  <p className="vx-eyebrow">RECORD MANAGEMENT</p>
                  <h2>Version History</h2>
                  <p>
                    Review and restore previous company information
                    snapshots.
                  </p>
                </div>
                <History size={26} />
              </div>

              <div className="vx-empty-state">
                <History size={38} />
                <h3>Company Information Versions</h3>
                <p>
                  Open the dedicated version history workspace
                  to inspect saved snapshots and available
                  restoration operations.
                </p>

                <Link
                  href="/dashboard/website/company-information/versions"
                  className="vx-button vx-button-primary"
                >
                  <History size={17} />
                  Open Version History
                </Link>
              </div>
            </section>
          )}

          {activeSection === "governance" && (
            <section className="vx-panel">
              <div className="vx-panel-heading">
                <div>
                  <p className="vx-eyebrow">SECURITY & ACCOUNTABILITY</p>
                  <h2>Governance & Activity</h2>
                  <p>
                    Review the governance principles protecting
                    corporate information.
                  </p>
                </div>
                <ShieldCheck size={26} />
              </div>

              <div className="vx-governance-grid">
                <article>
                  <ShieldCheck size={25} />
                  <h3>Administrative Protection</h3>
                  <p>
                    Corporate management actions use the
                    protected administration API.
                  </p>
                </article>

                <article>
                  <History size={25} />
                  <h3>Version Records</h3>
                  <p>
                    Company information snapshots can be reviewed
                    through the version history workspace.
                  </p>
                </article>

                <article>
                  <Users size={25} />
                  <h3>Executive Authority</h3>
                  <p>
                    Access depends on the configured executive
                    permissions and active administrator status.
                  </p>
                </article>

                <article>
                  <Activity size={25} />
                  <h3>Accountability</h3>
                  <p>
                    Administrative actions should be recorded
                    through the platform audit system.
                  </p>
                </article>
              </div>
            </section>
          )}

          {showPreview && (
            <div className="vx-preview-overlay">
              <section
                className="vx-preview-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Company information preview"
              >
                <div className="vx-preview-header">
                  <div>
                    <p className="vx-eyebrow">PUBLIC PRESENTATION</p>
                    <h2>Company Information Preview</h2>
                  </div>

                  <button
                    type="button"
                    className="vx-icon-button"
                    onClick={() => setShowPreview(false)}
                    aria-label="Close preview"
                  >
                    <X size={21} />
                  </button>
                </div>

                <div className="vx-preview-brand">
                  {getAsset("company_logo") && (
                    <img
                      src={getAsset("company_logo")?.public_url}
                      alt="Company logo"
                    />
                  )}

                  <span>{company.division}</span>
                  <h2>{company.name}</h2>
                  <p>{company.tagline}</p>
                </div>

                <div className="vx-preview-body">
                  <h3>About Our Company</h3>
                  <p>{company.overview}</p>

                  <div className="vx-preview-grid">
                    <div>
       
              
        
