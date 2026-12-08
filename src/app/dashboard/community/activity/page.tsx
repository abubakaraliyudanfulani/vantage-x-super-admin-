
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
  FileText,
  Settings,
  Bell,
  CheckCircle2,
  ClipboardList,
  Search,
  LockKeyhole,
  Monitor,
  CalendarDays,
  Database,
  AlertTriangle,
  FileSearch,
  Globe,
  Eye,
  Filter,
} from "lucide-react";

const activityAreas = [
  {
    title: "Member Account Activity",
    description:
      "Organise authorised records of relevant member account activities and changes.",
    icon: Users,
  },
  {
    title: "Authentication Activity",
    description:
      "Structure monitoring of sign-in events and authentication-related records.",
    icon: LogIn,
  },
  {
    title: "Administrator Activity",
    description:
      "Maintain visibility into authorised administrative operations and decisions.",
    icon: UserCheck,
  },
  {
    title: "Content Activity",
    description:
      "Organise records relating to content creation, publication and moderation.",
    icon: FileText,
  },
  {
    title: "Security Events",
    description:
      "Structure authorised review of security-related events and potential concerns.",
    icon: ShieldCheck,
  },
  {
    title: "Permission Changes",
    description:
      "Track authorised changes to administrative roles and access permissions.",
    icon: LockKeyhole,
  },
  {
    title: "Platform Configuration",
    description:
      "Organise records of approved Community configuration changes.",
    icon: Settings,
  },
  {
    title: "Notification Activity",
    description:
      "Structure records of official notification and communication operations.",
    icon: Bell,
  },
  {
    title: "System Operations",
    description:
      "Prepare a framework for monitoring relevant platform operational events.",
    icon: Monitor,
  },
  {
    title: "Report and Complaint Activity",
    description:
      "Organise records of report reviews, escalations and case resolutions.",
    icon: ClipboardList,
  },
  {
    title: "Activity History",
    description:
      "Maintain an organised historical record of authorised platform activities.",
    icon: History,
  },
  {
    title: "Regional Activity",
    description:
      "Support appropriately aggregated regional activity reporting where permitted.",
    icon: Globe,
  },
];

const eventCategories = [
  {
    title: "Account Events",
    description:
      "Registration, profile updates, account status changes and recovery events.",
  },
  {
    title: "Authentication Events",
    description:
      "Sign-in activity, sign-out records and authentication security events.",
  },
  {
    title: "Content Events",
    description:
      "Content submission, publication, editing, removal and moderation actions.",
  },
  {
    title: "Administrative Events",
    description:
      "Administrative access, approvals, reviews and management actions.",
  },
  {
    title: "Security Events",
    description:
      "Permission changes, security alerts and relevant protection events.",
  },
  {
    title: "Communication Events",
    description:
      "Official announcements, notifications and communication operations.",
  },
];

const proposedEventFields = [
  "Event reference number",
  "Event category",
  "Event description",
  "Event date and time",
  "Relevant account or administrator reference",
  "Affected platform resource",
  "Action performed",
  "Action outcome",
  "Source system",
  "Review or investigation status",
  "Related audit reference",
];

const monitoringTools = [
  {
    title: "Activity Directory",
    description:
      "Organise recorded events into a structured administrative directory.",
    icon: ClipboardList,
  },
  {
    title: "Activity Search",
    description:
      "Support authorised searches across available activity records.",
    icon: Search,
  },
  {
    title: "Event Filtering",
    description:
      "Organise events by category, date, account and relevant status.",
    icon: Filter,
  },
  {
    title: "Event Investigation",
    description:
      "Provide a structured process for reviewing relevant events.",
    icon: FileSearch,
  },
  {
    title: "Activity Review",
    description:
      "Support authorised examination of important administrative events.",
    icon: Eye,
  },
  {
    title: "Historical Reporting",
    description:
      "Prepare reports from verified historical activity records.",
    icon: History,
  },
];

const monitoringStandards = [
  "Record important administrative actions accurately.",
  "Use trusted timestamps and verified event sources.",
  "Restrict activity records to authorised reviewers.",
  "Protect sensitive member and administrator information.",
  "Do not treat every unusual event as proof of misconduct.",
  "Preserve relevant audit records against unauthorised alteration.",
  "Document investigations and administrative decisions.",
  "Apply appropriate data retention and access policies.",
  "Distinguish live events from historical and illustrative records.",
  "Review monitoring procedures regularly.",
];

export default function CommunityActivityPage() {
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
            COMMUNITY MANAGEMENT / OPERATIONAL MONITORING
          </div>

          <h1>Community Activity Monitoring</h1>

          <p>
            A central monitoring framework for VANTAGE X
            COMMUNITY. Organise member account events,
            administrator activities, authentication
            records, content operations, security events
            and historical activity reporting.
          </p>

          <div className="workspace-status">
            <span />
            Activity monitoring — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Visibility, accountability and privacy protection</strong>

            <p>
              Activity monitoring must use verified event
              sources, appropriate access permissions and
              responsible retention procedures. This page
              does not currently collect live visitor data,
              member activity, login events or administrator
              audit records.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                MONITORING DEPARTMENTS
              </span>

              <h2>Community activity areas</h2>

              <p>
                Twelve proposed areas for centralised
                operational activity monitoring.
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

              <h2>Proposed activity event categories</h2>

              <p>
                Categories for organising events from
                verified Community services.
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

                <Activity size={18} />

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

              <h2>Proposed event information</h2>

              <p>
                Information required for traceable
                activity monitoring.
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

              <h2>Planned monitoring tools</h2>

              <p>
                Future tools for reviewing and organising
                Community activity records.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {monitoringTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <article
                  className="management-card"
                  key={tool.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{tool.title}</h3>

                  <p>{tool.description}</p>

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
                MONITORING GOVERNANCE
              </span>

              <h2>Activity monitoring standards</h2>

              <p>
                Principles for reliable, secure and
                accountable operational monitoring.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {monitoringStandards.map((standard) => (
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

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                OPERATIONAL OBJECTIVES
              </span>

              <h2>Monitoring outcomes</h2>

              <p>
                The intended value of a verified
                Community monitoring system.
              </p>
            </div>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <Eye size={18} />
              <div>
                <strong>Improve operational visibility</strong>
                <p>
                  Help authorised administrators understand
                  relevant platform activity.
                </p>
              </div>
            </div>

            <div className="information-row">
              <ShieldCheck size={18} />
              <div>
                <strong>Strengthen platform protection</strong>
                <p>
                  Support review of security-related events
                  and potential operational risks.
                </p>
              </div>
            </div>

            <div className="information-row">
              <History size={18} />
              <div>
                <strong>Preserve accountability</strong>
                <p>
                  Maintain appropriate historical records
                  of significant administrative actions.
                </p>
              </div>
            </div>

            <div className="information-row">
              <CheckCircle2 size={18} />
              <div>
                <strong>Support informed decisions</strong>
                <p>
                  Provide verified activity information
                  for authorised operational reviews.
                </p>
              </div>
            </div>

            <div className="information-row">
              <CalendarDays size={18} />
              <div>
                <strong>Understand activity over time</strong>
                <p>
                  Organise records into meaningful
                  reporting periods.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live activity records connected</h2>

          <p>
            Member activity, administrator actions,
            authentication events, visitor monitoring,
            security events and system logs are not
            currently connected. Future implementation
            requires verified event sources, suitable
            permissions and privacy-conscious data handling.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified activity integration.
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
