
import Link from "next/link";
import {
  ArrowLeft,
  Activity,
  History,
  ShieldCheck,
  Clock3,
  Users,
  UserCheck,
  LogIn,
  Eye,
  FileText,
  Settings,
  Bell,
  CheckCircle2,
  ClipboardList,
  Search,
  LockKeyhole,
  Monitor,
  Smartphone,
  CalendarDays,
  Database,
  Network,
  AlertTriangle,
  FileSearch,
  Globe,
} from "lucide-react";

const activityAreas = [
  {
    title: "Partner Account Activity",
    description:
      "Organise records of important activities associated with partner accounts.",
    icon: Users,
  },
  {
    title: "Administrator Activity",
    description:
      "Structure a traceable history of authorised administrative operations.",
    icon: UserCheck,
  },
  {
    title: "Login and Access History",
    description:
      "Record relevant authentication and account access events from connected services.",
    icon: LogIn,
  },
  {
    title: "Project Activity",
    description:
      "Organise important project updates, milestone events and administrative changes.",
    icon: Activity,
  },
  {
    title: "Document Activity",
    description:
      "Track authorised document submissions, reviews and administrative actions.",
    icon: FileText,
  },
  {
    title: "Communication Activity",
    description:
      "Structure records of official partner communication events.",
    icon: Bell,
  },
  {
    title: "Configuration Changes",
    description:
      "Maintain a proposed history of important partnership administration settings changes.",
    icon: Settings,
  },
  {
    title: "Security Events",
    description:
      "Organise security-related events requiring administrative attention.",
    icon: ShieldCheck,
  },
];

const eventCategories = [
  {
    title: "Account Events",
    description:
      "Account registration, profile updates, account status changes and authorised access.",
  },
  {
    title: "Partnership Events",
    description:
      "Application submissions, agreement updates and relationship status changes.",
  },
  {
    title: "Project Events",
    description:
      "Project creation, milestone updates, reviews and completion records.",
  },
  {
    title: "Document Events",
    description:
      "Document submission, verification, approval, access and archiving.",
  },
  {
    title: "Financial Administration Events",
    description:
      "Financial record creation, review, approval and reconciliation events.",
  },
  {
    title: "Communication Events",
    description:
      "Official notices, correspondence and communication delivery events.",
  },
  {
    title: "Security Events",
    description:
      "Authentication failures, permission changes and relevant security alerts.",
  },
  {
    title: "System Events",
    description:
      "Important application configuration and integration events.",
  },
];

const proposedEventFields = [
  "Unique activity event reference",
  "Event category",
  "Event description",
  "Event timestamp",
  "Actor or administrator reference",
  "Affected partner reference",
  "Affected project reference",
  "Affected record reference",
  "Action performed",
  "Previous state reference where appropriate",
  "New state reference where appropriate",
  "Source platform",
  "Session or request reference where appropriate",
  "Event outcome",
  "IP address where lawfully collected and necessary",
  "Device or client information where appropriate",
  "Severity classification",
  "Review and investigation status",
];

const activityControls = [
  {
    title: "Activity Search",
    description:
      "Find relevant events through approved filters and record references.",
    icon: Search,
  },
  {
    title: "Event Investigation",
    description:
      "Support authorised review of unusual or important activity.",
    icon: FileSearch,
  },
  {
    title: "Audit History",
    description:
      "Preserve traceable records of important administrative events.",
    icon: History,
  },
  {
    title: "Access Monitoring",
    description:
      "Organise relevant account access events from connected systems.",
    icon: Eye,
  },
  {
    title: "Security Alerts",
    description:
      "Structure the identification and review of relevant security events.",
    icon: AlertTriangle,
  },
  {
    title: "Activity Reporting",
    description:
      "Prepare authorised summaries of recorded partnership activities.",
    icon: ClipboardList,
  },
];

const activityStandards = [
  "Record important events with accurate timestamps.",
  "Identify the responsible actor where reliable information is available.",
  "Protect activity records against unauthorised modification.",
  "Restrict audit history to authorised personnel.",
  "Distinguish verified events from unconfirmed alerts.",
  "Preserve relevant evidence for authorised investigations.",
  "Avoid collecting unnecessary personal or device information.",
  "Apply appropriate retention and deletion policies.",
  "Record administrative permission changes.",
  "Maintain traceability across connected platform operations.",
];

export default function PartnershipActivityPage() {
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
            PARTNERSHIP MANAGEMENT / ACTIVITY MONITORING
          </div>

          <h1>Partnership Activity Monitoring</h1>

          <p>
            A central activity monitoring workspace
            designed to organise partner account events,
            administrator actions, project updates,
            document activities, communication events,
            security records and important operational
            changes across the VANTAGE X partnership network.
          </p>

          <div className="workspace-status">
            <span />
            Activity monitoring — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Transparent and protected activity monitoring</strong>

            <p>
              Activity records should be accurate,
              relevant and protected against unauthorised
              modification. Access to sensitive audit
              information must be restricted. Monitoring
              should follow applicable privacy and data
              protection requirements. No live activity
              stream is currently connected.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ACTIVITY ADMINISTRATION
              </span>

              <h2>Monitoring areas</h2>

              <p>
                Proposed departments for tracking important
                partnership and administrative events.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {activityAreas.map((area) => {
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
                EVENT CLASSIFICATION
              </span>

              <h2>Activity event categories</h2>

              <p>
                A proposed classification system for
                partnership operational events.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {eventCategories.map((category, index) => (
              <div
                className="information-row"
                key={category.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Activity size={17} />

                <div>
                  <strong>{category.title}</strong>
                  <p>{category.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ACTIVITY RECORD STRUCTURE
              </span>

              <h2>Proposed activity information fields</h2>

              <p>
                Information fields to consider when
                implementing activity monitoring.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedEventFields.map((field, index) => (
              <div
                className="information-row"
                key={field}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileText size={17} />
                <span>{field}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                MONITORING CAPABILITIES
              </span>

              <h2>Planned activity monitoring tools</h2>

              <p>
                Future tools for reviewing and investigating
                important operational events.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {activityControls.map((control) => {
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
                ACTIVITY GOVERNANCE
              </span>

              <h2>Monitoring and audit standards</h2>

              <p>
                Principles for responsible activity
                monitoring and audit record protection.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {activityStandards.map((standard) => (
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

          <h2>No live activity stream connected</h2>

          <p>
            This workspace does not currently collect
            partner login events, visitor activity,
            administrator actions, device information
            or project events. Actual monitoring requires
            authorised event sources, privacy controls,
            secure audit storage and verified integrations.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified activity monitoring integration.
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
