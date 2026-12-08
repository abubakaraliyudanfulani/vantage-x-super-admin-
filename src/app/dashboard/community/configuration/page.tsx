
import Link from "next/link";
import {
  ArrowLeft,
  Settings,
  SlidersHorizontal,
  ShieldCheck,
  Users,
  UserPlus,
  FileText,
  Bell,
  Mail,
  Globe,
  LockKeyhole,
  Database,
  Clock3,
  CheckCircle2,
  ClipboardList,
  History,
  Network,
  Workflow,
  CalendarDays,
  BriefcaseBusiness,
  RefreshCw,
  Server,
  Video,
  Image,
  MessageCircle,
  Smartphone,
  Eye,
} from "lucide-react";

const configurationAreas = [
  {
    title: "General Platform Settings",
    description:
      "Organise the proposed general identity, operational preferences and platform information.",
    icon: Settings,
  },
  {
    title: "Registration Settings",
    description:
      "Define proposed registration requirements, onboarding procedures and account creation policies.",
    icon: UserPlus,
  },
  {
    title: "Member Account Settings",
    description:
      "Structure member profile preferences and account management requirements.",
    icon: Users,
  },
  {
    title: "Privacy and Audience",
    description:
      "Organise proposed privacy preferences, visibility controls and audience settings.",
    icon: Eye,
  },
  {
    title: "Security Configuration",
    description:
      "Define security requirements and authorised account protection controls.",
    icon: ShieldCheck,
  },
  {
    title: "Notification Settings",
    description:
      "Structure notification preferences and communication delivery requirements.",
    icon: Bell,
  },
  {
    title: "Content Configuration",
    description:
      "Organise supported content categories, publication preferences and content policies.",
    icon: Video,
  },
  {
    title: "Media Configuration",
    description:
      "Define proposed media management and image and video requirements.",
    icon: Image,
  },
  {
    title: "Messaging Configuration",
    description:
      "Structure messaging preferences and communication restrictions.",
    icon: MessageCircle,
  },
  {
    title: "Mobile Experience",
    description:
      "Plan mobile platform preferences and responsive application requirements.",
    icon: Smartphone,
  },
  {
    title: "Data Management",
    description:
      "Organise data governance, retention requirements and authorised information handling.",
    icon: Database,
  },
  {
    title: "Integration Settings",
    description:
      "Coordinate approved connections with existing Community and VANTAGE X services.",
    icon: Network,
  },
];

const proposedSettings = [
  {
    title: "Platform Identity",
    description:
      "Community name, platform description, branding and official contact information.",
  },
  {
    title: "Membership Rules",
    description:
      "Registration eligibility, onboarding requirements and account classifications.",
  },
  {
    title: "Profile Preferences",
    description:
      "Profile visibility, public information and member privacy preferences.",
  },
  {
    title: "Content Policies",
    description:
      "Publication requirements, supported content categories and moderation standards.",
  },
  {
    title: "Communication Preferences",
    description:
      "Notification categories, delivery channels and member communication preferences.",
  },
  {
    title: "Security Requirements",
    description:
      "Authentication standards, session policies and administrative protection.",
  },
  {
    title: "Data Retention",
    description:
      "Approved information retention, archival and deletion requirements.",
  },
  {
    title: "Operational Preferences",
    description:
      "Platform maintenance, administrative workflows and service configuration.",
  },
];

const configurationControls = [
  {
    title: "Configuration Approval",
    description:
      "Require authorised review before important settings are changed.",
    icon: CheckCircle2,
  },
  {
    title: "Configuration History",
    description:
      "Maintain traceable records of approved configuration changes.",
    icon: History,
  },
  {
    title: "Access Restrictions",
    description:
      "Restrict sensitive configuration options to authorised administrators.",
    icon: LockKeyhole,
  },
  {
    title: "Configuration Validation",
    description:
      "Validate proposed settings before they are applied to live services.",
    icon: ClipboardList,
  },
  {
    title: "Change Recovery",
    description:
      "Plan controlled recovery procedures for approved configuration changes.",
    icon: RefreshCw,
  },
  {
    title: "Integration Monitoring",
    description:
      "Review the availability and status of connected services.",
    icon: Server,
  },
];

const configurationPrinciples = [
  "Do not change existing production settings without explicit authorisation.",
  "Verify the affected platform and service before applying changes.",
  "Preserve existing Community authentication and database structures.",
  "Use role-based permissions for sensitive configuration operations.",
  "Document important settings and their approved values.",
  "Validate configuration changes before deployment.",
  "Maintain appropriate backups and recovery procedures.",
  "Protect private member information and confidential settings.",
  "Maintain a traceable history of significant configuration changes.",
  "Test integrations without disrupting existing Community operations.",
];

const configurationWorkflow = [
  {
    title: "Configuration Proposal",
    description:
      "An authorised administrator identifies and documents a proposed change.",
  },
  {
    title: "Impact Assessment",
    description:
      "Review affected services, security implications and possible operational risks.",
  },
  {
    title: "Authorised Approval",
    description:
      "Obtain the required approval from the responsible administrator.",
  },
  {
    title: "Validation and Testing",
    description:
      "Validate the proposed configuration in an appropriate testing environment.",
  },
  {
    title: "Controlled Implementation",
    description:
      "Apply an approved change through a verified integration.",
  },
  {
    title: "Post-Change Review",
    description:
      "Confirm the outcome and preserve an appropriate change record.",
  },
];

export default function CommunityConfigurationPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/community"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Community Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            COMMUNITY MANAGEMENT / PLATFORM CONFIGURATION
          </div>

          <h1>Community Configuration</h1>

          <p>
            The central configuration administration
            framework for VANTAGE X COMMUNITY. Organise
            platform preferences, membership policies,
            privacy requirements, security standards,
            notifications, content settings, integrations
            and controlled operational changes.
          </p>

          <div className="workspace-status">
            <span />
            Configuration services — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Controlled configuration and system preservation</strong>

            <p>
              This workspace provides a proposed
              configuration framework only. It does not
              change existing Community settings, database
              structures, authentication, media storage or
              platform services. All future changes must
              be verified, authorised and tested before
              implementation.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CONFIGURATION DEPARTMENTS
              </span>

              <h2>Community configuration areas</h2>

              <p>
                Twelve proposed areas for coordinated
                Community platform configuration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {configurationAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  className="management-card"
                  key={area.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{area.title}</h3>

                  <p>{area.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Integration pending</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PLATFORM SETTINGS
              </span>

              <h2>Proposed configuration structure</h2>

              <p>
                Categories of settings that may be
                administered through verified integrations.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedSettings.map((setting, index) => (
              <div
                className="information-row"
                key={setting.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <SlidersHorizontal size={18} />

                <div>
                  <strong>{setting.title}</strong>
                  <p>{setting.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CONFIGURATION GOVERNANCE
              </span>

              <h2>Planned administrative controls</h2>

              <p>
                Controls for safe and accountable
                configuration management.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {configurationControls.map((control) => {
              const Icon = control.icon;

              return (
                <article
                  className="management-card"
                  key={control.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{control.title}</h3>

                  <p>{control.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Not connected</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CHANGE MANAGEMENT
              </span>

              <h2>Proposed configuration workflow</h2>

              <p>
                A controlled process for future
                configuration changes.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {configurationWorkflow.map((stage, index) => (
              <div
                className="information-row"
                key={stage.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Workflow size={18} />

                <div>
                  <strong>{stage.title}</strong>
                  <p>{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CONFIGURATION STANDARDS
              </span>

              <h2>System protection principles</h2>

              <p>
                Standards for responsible platform
                configuration and long-term reliability.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {configurationPrinciples.map((principle) => (
              <div
                className="information-row"
                key={principle}
              >
                <ShieldCheck size={17} />
                <span>{principle}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                LONG-TERM PLATFORM OBJECTIVES
              </span>

              <h2>Configuration management objectives</h2>

              <p>
                The intended value of a verified
                configuration administration system.
              </p>
            </div>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <Settings size={18} />
              <div>
                <strong>Centralised administration</strong>
                <p>
                  Organise approved Community settings
                  through a structured administration system.
                </p>
              </div>
            </div>

            <div className="information-row">
              <ShieldCheck size={18} />
              <div>
                <strong>Protect platform integrity</strong>
                <p>
                  Preserve existing security, authentication
                  and database protections.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Network size={18} />
              <div>
                <strong>Coordinate platform integrations</strong>
                <p>
                  Support controlled connections with
                  approved VANTAGE X services.
                </p>
              </div>
            </div>

            <div className="information-row">
              <History size={18} />
              <div>
                <strong>Maintain configuration accountability</strong>
                <p>
                  Preserve appropriate records of
                  authorised changes and approvals.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Clock3 size={18} />
              <div>
                <strong>Support long-term reliability</strong>
                <p>
                  Encourage careful testing, maintenance
                  and controlled system improvements.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live configuration connected</h2>

          <p>
            Community settings, registration policies,
            notification preferences, privacy controls,
            security configuration and external integrations
            are not currently connected to this workspace.
            Future implementation must preserve existing
            Community systems and use verified permissions
            and configuration sources.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified configuration integration.
            </span>
          </div>
        </section>

        <footer className="workspace-footer">
          <span>VANTAGE X GROUP LTD — Estates &amp; Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </footer>
      </div>
    </main>
  );
                  }
