
import Link from "next/link";
import {
  ArrowLeft,
  Settings,
  SlidersHorizontal,
  ShieldCheck,
  Building2,
  Handshake,
  Users,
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
  FileCheck,
  RefreshCw,
  Server,
} from "lucide-react";

const configurationAreas = [
  {
    title: "General Partnership Settings",
    description:
      "Organise the general operational preferences and administrative settings of the partnership platform.",
    icon: Settings,
  },
  {
    title: "Partner Registration Rules",
    description:
      "Define proposed registration requirements, onboarding rules and verification procedures.",
    icon: Users,
  },
  {
    title: "Partnership Categories",
    description:
      "Organise partnership classifications and relationship types.",
    icon: Handshake,
  },
  {
    title: "Application Configuration",
    description:
      "Structure application requirements, review stages and approval policies.",
    icon: ClipboardList,
  },
  {
    title: "Agreement Configuration",
    description:
      "Organise agreement templates, review procedures and approval requirements.",
    icon: FileText,
  },
  {
    title: "Notification Preferences",
    description:
      "Define proposed notification categories and communication preferences.",
    icon: Bell,
  },
  {
    title: "Communication Settings",
    description:
      "Organise official communication preferences and authorised channels.",
    icon: Mail,
  },
  {
    title: "Security Configuration",
    description:
      "Structure security requirements and administrative protection policies.",
    icon: LockKeyhole,
  },
  {
    title: "Document Policies",
    description:
      "Define proposed document classifications, review requirements and retention policies.",
    icon: FileCheck,
  },
  {
    title: "Financial Administration Rules",
    description:
      "Organise financial record approval and reconciliation requirements.",
    icon: Building2,
  },
  {
    title: "Workflow Configuration",
    description:
      "Structure administrative workflows, review stages and escalation procedures.",
    icon: Workflow,
  },
  {
    title: "Integration Management",
    description:
      "Organise the configuration requirements for approved external integrations.",
    icon: Network,
  },
];

const configurationGroups = [
  {
    title: "Business Identity",
    description:
      "Company identity, partnership department information and official contact references.",
  },
  {
    title: "Registration and Onboarding",
    description:
      "Registration requirements, verification rules and partner onboarding procedures.",
  },
  {
    title: "Applications and Approvals",
    description:
      "Application categories, assessment requirements and authorised approval stages.",
  },
  {
    title: "Partner Accounts",
    description:
      "Account preferences, profile requirements and access policies.",
  },
  {
    title: "Projects and Agreements",
    description:
      "Project classification, agreement requirements and relationship management rules.",
  },
  {
    title: "Financial Administration",
    description:
      "Financial recordkeeping, verification and approval procedures.",
  },
  {
    title: "Documents and Records",
    description:
      "Document categories, review procedures and retention requirements.",
  },
  {
    title: "Communications",
    description:
      "Official messaging, notification preferences and communication policies.",
  },
  {
    title: "Security and Privacy",
    description:
      "Access controls, confidentiality policies and information protection.",
  },
  {
    title: "Reporting and Monitoring",
    description:
      "Performance reporting, activity monitoring and administrative oversight.",
  },
];

const proposedSettings = [
  "Partnership platform display name",
  "Official company identity information",
  "Partner registration requirements",
  "Partner classification rules",
  "Application submission requirements",
  "Application review and approval stages",
  "Agreement review and approval policies",
  "Project classification and lifecycle rules",
  "Financial record approval requirements",
  "Document categories and file restrictions",
  "Document review and retention policies",
  "Communication and notification preferences",
  "Partner access and permission policies",
  "Security and authentication requirements",
  "Activity monitoring and audit policies",
  "Reporting and performance review intervals",
  "Integration configuration references",
  "Configuration change history",
];

const configurationControls = [
  {
    title: "Configuration Review",
    description:
      "Support review of proposed settings before operational implementation.",
    icon: ClipboardList,
  },
  {
    title: "Authorised Changes",
    description:
      "Restrict important configuration changes to approved administrators.",
    icon: ShieldCheck,
  },
  {
    title: "Configuration History",
    description:
      "Maintain traceable records of important configuration changes.",
    icon: History,
  },
  {
    title: "Workflow Management",
    description:
      "Organise the rules and stages governing partnership administration.",
    icon: Workflow,
  },
  {
    title: "Integration Controls",
    description:
      "Structure the management of approved platform connections.",
    icon: Network,
  },
  {
    title: "Configuration Recovery",
    description:
      "Plan authorised review and recovery procedures for configuration changes.",
    icon: RefreshCw,
  },
];

const configurationStandards = [
  "Require authorisation before changing important operational settings.",
  "Document the purpose and impact of configuration changes.",
  "Preserve the existing authentication and permission architecture.",
  "Protect confidential company and partner information.",
  "Test significant changes before production implementation.",
  "Maintain traceable configuration history.",
  "Avoid changing financial and approval rules without appropriate authority.",
  "Review external integrations before enabling them.",
  "Maintain secure configuration and backup procedures.",
  "Apply relevant legal, regulatory and business requirements.",
];

export default function PartnershipConfigurationPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/partnerships"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Partnership Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            PARTNERSHIP MANAGEMENT / CONFIGURATION
          </div>

          <h1>Partnership Configuration</h1>

          <p>
            A central configuration administration
            workspace designed to organise partnership
            platform settings, registration requirements,
            application policies, agreements, partner
            accounts, financial procedures, documents,
            communications, security controls and
            operational workflows across VANTAGE X GROUP LTD.
          </p>

          <div className="workspace-status">
            <span />
            Configuration management — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Controlled configuration management</strong>

            <p>
              Important configuration changes can affect
              partner access, business processes and
              confidential records. Changes should be
              authorised, reviewed, tested and recorded
              before implementation. This workspace
              currently presents a proposed configuration
              structure and does not change live settings.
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
                Proposed settings departments for
                administering partnership operations.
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
                CONFIGURATION CLASSIFICATION
              </span>

              <h2>Partnership configuration groups</h2>

              <p>
                A proposed organisation of platform-wide
                partnership settings.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {configurationGroups.map((group, index) => (
              <div
                className="information-row"
                key={group.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <SlidersHorizontal size={17} />

                <div>
                  <strong>{group.title}</strong>
                  <p>{group.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                SETTINGS STRUCTURE
              </span>

              <h2>Proposed configuration parameters</h2>

              <p>
                Settings that may be considered during
                future implementation.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedSettings.map((setting, index) => (
              <div
                className="information-row"
                key={setting}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Settings size={17} />
                <span>{setting}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CONFIGURATION CONTROLS
              </span>

              <h2>Planned configuration capabilities</h2>

              <p>
                Future tools for controlled platform
                configuration and administration.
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
                CONFIGURATION GOVERNANCE
              </span>

              <h2>Configuration protection standards</h2>

              <p>
                Principles for maintaining reliable,
                secure and accountable platform settings.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {configurationStandards.map((standard) => (
              <div
                className="information-row"
                key={standard}
              >
                <ShieldCheck size={17} />
                <span>{standard}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live configuration service connected</h2>

          <p>
            This workspace does not currently change
            partnership settings, registration rules,
            access permissions, approval workflows,
            notification preferences or external
            integrations. Operational configuration
            requires verified settings storage,
            authorisation controls, testing and
            configuration audit records.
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
