
import Link from "next/link";
import {
  ArrowLeft,
  Settings,
  SlidersHorizontal,
  Building2,
  Palette,
  Globe2,
  ShieldCheck,
  Users,
  Bell,
  Database,
  Plug,
  HardDrive,
  Wrench,
  LockKeyhole,
  Activity,
  FileText,
  Server,
  RefreshCw,
} from "lucide-react";

const configurationAreas = [
  {
    title: "Global System Settings",
    description:
      "Centralise approved organisational settings and operational preferences for the administration environment.",
    icon: SlidersHorizontal,
  },
  {
    title: "Company Identity & Branding",
    description:
      "Manage approved company identity information, logos, colours, brand assets and presentation settings.",
    icon: Building2,
  },
  {
    title: "Website Configuration",
    description:
      "Organise website settings, navigation preferences, public information and approved content configuration.",
    icon: Globe2,
  },
  {
    title: "Visual Appearance",
    description:
      "Coordinate interface appearance, visual themes, typography and responsive presentation standards.",
    icon: Palette,
  },
  {
    title: "Administrator Permissions",
    description:
      "Manage authorised administrative access, roles, permissions and platform responsibilities.",
    icon: Users,
  },
  {
    title: "Security Configuration",
    description:
      "Coordinate authentication requirements, security policies, session controls and access protection.",
    icon: LockKeyhole,
  },
  {
    title: "Portal Configuration",
    description:
      "Organise settings and operational preferences for investor, client and partnership portals.",
    icon: Settings,
  },
  {
    title: "Registration Settings",
    description:
      "Plan account registration rules, verification requirements and platform-specific onboarding settings.",
    icon: ShieldCheck,
  },
  {
    title: "Notification Configuration",
    description:
      "Coordinate notification preferences, communication rules and approved delivery settings.",
    icon: Bell,
  },
  {
    title: "Database Management",
    description:
      "Provide controlled visibility into connected data services, configuration and integration status.",
    icon: Database,
  },
  {
    title: "External Integrations",
    description:
      "Manage the configuration framework for approved third-party services and connected applications.",
    icon: Plug,
  },
  {
    title: "Backup & Recovery",
    description:
      "Organise backup policies, recovery planning, restoration procedures and operational safeguards.",
    icon: HardDrive,
  },
  {
    title: "System Maintenance",
    description:
      "Coordinate maintenance schedules, operational notices and approved system updates.",
    icon: Wrench,
  },
  {
    title: "System Health",
    description:
      "Provide future visibility into service availability, application performance and operational warnings.",
    icon: Activity,
  },
  {
    title: "Configuration History",
    description:
      "Maintain traceable records of important configuration changes and authorised administrative actions.",
    icon: FileText,
  },
  {
    title: "Infrastructure Monitoring",
    description:
      "Organise monitoring of application infrastructure and connected service dependencies.",
    icon: Server,
  },
];

const configurationStandards = [
  "Changes must be restricted to administrators with the appropriate permissions.",
  "Sensitive settings must never be exposed in public-facing code.",
  "Important changes must be recorded with the responsible administrator and timestamp.",
  "Database changes must follow a reviewed and approved procedure.",
  "Backups and recovery procedures must be verified rather than merely assumed.",
  "Critical configuration changes should have a documented rollback procedure.",
  "Existing production systems must be protected from accidental modification.",
];

export default function ConfigurationPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          Back to Executive Dashboard
        </Link>

        <section className="workspace-hero">
          <div className="workspace-hero-icon">
            <Settings size={27} />
          </div>

          <p className="workspace-eyebrow">
            CENTRAL ADMINISTRATION / SYSTEM CONTROL
          </p>

          <h1>System Configuration & Control Centre</h1>

          <p className="workspace-description">
            A central configuration environment designed to coordinate
            approved system settings, organisational preferences, security
            policies, connected services and operational infrastructure
            throughout the VANTAGE X digital ecosystem.
          </p>

          <div className="workspace-meta">
            <span>
              <Settings size={15} />
              Central system management
            </span>
            <span>
              <ShieldCheck size={15} />
              Controlled configuration
            </span>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">SYSTEM ADMINISTRATION</p>
              <h2>Configuration departments</h2>
              <p>
                The planned control areas for managing the settings and
                infrastructure of connected VANTAGE X platforms.
              </p>
            </div>
          </div>

          <div className="workspace-grid">
            {configurationAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article className="workspace-card" key={area.title}>
                  <div className="workspace-card-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  <div className="workspace-card-footer">
                    <span>Configuration framework</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">OPERATIONAL CONTROL</p>
              <h2>Infrastructure management</h2>
              <p>
                Future tools for maintaining visibility and control over
                approved system configurations.
              </p>
            </div>
          </div>

          <div className="workspace-grid workspace-grid-compact">
            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Database size={21} />
              </div>
              <h3>Connected Services</h3>
              <p>
                Review verified connections and the operational status of
                approved data services.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <RefreshCw size={21} />
              </div>
              <h3>Recovery Management</h3>
              <p>
                Coordinate documented recovery procedures and verified
                restoration processes.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Activity size={21} />
              </div>
              <h3>System Diagnostics</h3>
              <p>
                Review available system health information, service warnings
                and operational indicators.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <FileText size={21} />
              </div>
              <h3>Change Management</h3>
              <p>
                Organise configuration reviews, approvals, change history and
                rollback documentation.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">SECURITY & GOVERNANCE</p>
              <h2>Configuration protection standards</h2>
              <p>
                Every important system change must be controlled, reviewed
                and traceable.
              </p>
            </div>
          </div>

          <div className="workspace-policy">
            {configurationStandards.map((standard, index) => (
              <div className="workspace-policy-item" key={standard}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{standard}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-notice">
          <div className="workspace-notice-icon">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3>Configuration integration status</h3>
            <p>
              This workspace currently establishes the configuration
              structure and intended administrative capabilities. It does
              not modify existing Supabase projects, database schemas,
              authentication settings or production configurations. Actual
              management operations will require verified integrations,
              permission checks, testing and appropriate administrator
              approval.
            </p>
          </div>
        </section>

        <div className="workspace-bottom">
          <span>VANTAGE X GROUP LTD — Estates & Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </div>
      </div>
    </main>
  );
    }
