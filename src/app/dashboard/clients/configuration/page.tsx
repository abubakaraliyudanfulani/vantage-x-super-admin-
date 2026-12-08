
import Link from "next/link";
import {
  ArrowLeft,
  Settings,
  SlidersHorizontal,
  ShieldCheck,
  Globe,
  Users,
  UserCog,
  Bell,
  Mail,
  LockKeyhole,
  Database,
  Server,
  Languages,
  Clock3,
  CalendarDays,
  FileText,
  CheckCircle2,
  ClipboardList,
  History,
  RefreshCw,
  Monitor,
  Smartphone,
  Building2,
  AlertTriangle,
  Workflow,
} from "lucide-react";

const configurationAreas = [
  {
    title: "General Portal Settings",
    description:
      "Organise the proposed general configuration of the client portal.",
    icon: Settings,
  },
  {
    title: "Portal Identity",
    description:
      "Manage approved portal naming, identity and company information.",
    icon: Globe,
  },
  {
    title: "Registration Settings",
    description:
      "Structure client registration requirements and account onboarding rules.",
    icon: Users,
  },
  {
    title: "Account Policies",
    description:
      "Organise account status policies and client account administration rules.",
    icon: UserCog,
  },
  {
    title: "Notification Settings",
    description:
      "Plan approved notification preferences and communication rules.",
    icon: Bell,
  },
  {
    title: "Email Configuration",
    description:
      "Structure official email service settings and communication references.",
    icon: Mail,
  },
  {
    title: "Security Configuration",
    description:
      "Organise security policies and approved account protection settings.",
    icon: LockKeyhole,
  },
  {
    title: "Data Configuration",
    description:
      "Document data source references and approved information management rules.",
    icon: Database,
  },
  {
    title: "Regional Settings",
    description:
      "Plan language, regional formatting and time-zone configuration.",
    icon: Languages,
  },
  {
    title: "Workflow Configuration",
    description:
      "Structure approved client service and administrative workflows.",
    icon: Workflow,
  },
  {
    title: "System Integration",
    description:
      "Document connections with verified services and external platforms.",
    icon: Server,
  },
  {
    title: "Configuration History",
    description:
      "Maintain a traceable structure for authorised configuration changes.",
    icon: History,
  },
];

const proposedSettings = [
  {
    title: "Portal Name",
    description: "VANTAGE X CLIENT PORTAL",
  },
  {
    title: "Organisation",
    description: "VANTAGE X GROUP LTD — Estates & Co.",
  },
  {
    title: "Business Location",
    description: "Kano State, Nigeria",
  },
  {
    title: "Official Contact",
    description: "vantagexgroupltd@gmail.com",
  },
  {
    title: "Communication Policy",
    description: "Approved company communication channels",
  },
  {
    title: "Access Policy",
    description: "Authenticated and permission-controlled access",
  },
  {
    title: "Configuration Mode",
    description: "Proposed configuration — not yet connected",
  },
];

const configurationStandards = [
  "Preserve existing client accounts and authentication arrangements.",
  "Require authorisation before changing important portal settings.",
  "Keep sensitive configuration values outside public frontend code.",
  "Validate configuration changes before deployment.",
  "Maintain a traceable history of authorised changes.",
  "Protect existing database records and storage arrangements.",
  "Test configuration changes across supported devices.",
  "Document integrations, dependencies and recovery procedures.",
  "Avoid changing shared services without assessing their impact on other platforms.",
];

const futureCapabilities = [
  {
    title: "Portal Preferences",
    description:
      "Introduce controlled administration of approved client portal preferences.",
    icon: SlidersHorizontal,
  },
  {
    title: "Security Policies",
    description:
      "Manage verified security settings through authorised server-side controls.",
    icon: ShieldCheck,
  },
  {
    title: "Notification Rules",
    description:
      "Configure approved client notification procedures.",
    icon: Bell,
  },
  {
    title: "Regional Preferences",
    description:
      "Introduce supported language, date and regional formatting options.",
    icon: Globe,
  },
  {
    title: "System Health",
    description:
      "Display verified integration and service availability information.",
    icon: Monitor,
  },
  {
    title: "Configuration Backup",
    description:
      "Plan controlled configuration backup and recovery procedures.",
    icon: RefreshCw,
  },
];

const configurationReviewStages = [
  "Configuration requirement identified",
  "Change proposal prepared",
  "Technical impact reviewed",
  "Security implications assessed",
  "Authorised approval obtained",
  "Change implemented",
  "Configuration tested",
  "Change recorded and documented",
];

export default function ClientConfigurationPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/clients"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Client Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            CLIENT MANAGEMENT / SYSTEM CONFIGURATION
          </div>

          <h1>Client Portal Configuration</h1>

          <p>
            A central configuration administration
            workspace designed to organise portal
            preferences, registration policies,
            security settings, communication rules,
            regional preferences, integrations and
            operational configuration across VANTAGE X
            GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Configuration management — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Controlled system configuration</strong>

            <p>
              Configuration changes can affect client
              access, authentication, business operations
              and connected services. This workspace
              currently provides a proposed administration
              structure only. It does not change live
              settings, database configurations, security
              policies or external integrations.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CONFIGURATION ADMINISTRATION
              </span>

              <h2>Configuration management areas</h2>

              <p>
                Planned departments for administering
                client portal settings.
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
                PORTAL INFORMATION
              </span>

              <h2>Proposed portal configuration profile</h2>

              <p>
                Reference information for the intended
                client portal identity and administration.
                These are not live system settings.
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

                <Settings size={17} />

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

              <h2>Configuration change review process</h2>

              <p>
                Proposed procedures for reviewing and
                authorising important system changes.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {configurationReviewStages.map((stage, index) => (
              <div
                className="information-row"
                key={stage}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <ClipboardList size={17} />

                <span>{stage}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE CONFIGURATION TOOLS
              </span>

              <h2>Planned configuration capabilities</h2>

              <p>
                Features to be considered after the
                relevant system dependencies and
                authorisation controls have been verified.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {futureCapabilities.map((capability) => {
              const Icon = capability.icon;

              return (
                <article
                  className="management-card"
                  key={capability.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{capability.title}</h3>

                  <p>{capability.description}</p>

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
                TECHNICAL GOVERNANCE
              </span>

              <h2>Configuration protection standards</h2>

              <p>
                Principles for secure and reliable
                client portal administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {configurationStandards.map((standard) => (
              <div
                className="information-row"
                key={standard}
              >
                <CheckCircle2 size={17} />
                <span>{standard}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live configuration service connected</h2>

          <p>
            This workspace is not connected to a live
            client portal configuration service.
            Existing authentication, database settings,
            client records and integrations remain
            untouched. Future implementation will
            require verified configuration sources,
            server-side permission checks, controlled
            approvals and appropriate recovery procedures.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Awaiting verified configuration integration.</span>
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
