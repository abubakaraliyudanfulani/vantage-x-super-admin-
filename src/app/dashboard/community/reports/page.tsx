
import Link from "next/link";
import {
  ArrowLeft,
  Flag,
  ClipboardList,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Search,
  Filter,
  Clock3,
  CheckCircle2,
  History,
  Database,
  Users,
  MessageCircle,
  Eye,
  LockKeyhole,
  Scale,
  UserCheck,
  Archive,
  Bell,
} from "lucide-react";

const reportCategories = [
  {
    title: "Content Reports",
    description:
      "Complaints concerning posts, videos, photographs and other published material.",
    icon: FileText,
  },
  {
    title: "Member Complaints",
    description:
      "Reports concerning member interactions, conduct and community participation.",
    icon: Users,
  },
  {
    title: "Harassment Reports",
    description:
      "Complaints involving intimidation, targeted harassment or abusive behaviour.",
    icon: ShieldCheck,
  },
  {
    title: "Impersonation Reports",
    description:
      "Reports concerning potentially misleading identities or unauthorised representation.",
    icon: UserCheck,
  },
  {
    title: "Privacy Complaints",
    description:
      "Concerns involving exposure or misuse of private and confidential information.",
    icon: LockKeyhole,
  },
  {
    title: "Other Complaints",
    description:
      "Additional concerns requiring assessment under Community policies.",
    icon: MessageCircle,
  },
];

const reportStatuses = [
  {
    title: "Received",
    description:
      "A report has been submitted and recorded for assessment.",
  },
  {
    title: "Acknowledged",
    description:
      "The report has been recognised and entered into the review process.",
  },
  {
    title: "Under Review",
    description:
      "An authorised reviewer is assessing the complaint.",
  },
  {
    title: "Investigation",
    description:
      "Additional information is being examined where appropriate.",
  },
  {
    title: "Resolved",
    description:
      "The complaint has received a documented resolution.",
  },
  {
    title: "Closed",
    description:
      "The case has been formally concluded and retained according to policy.",
  },
];

const reportFields = [
  "Report reference number",
  "Report submission date",
  "Reporting member reference",
  "Reported account or content reference",
  "Report category",
  "Complaint description",
  "Supporting evidence reference",
  "Assigned administrator",
  "Review status",
  "Investigation summary",
  "Decision and resolution",
  "Member notification reference",
  "Appeal or escalation status",
  "Case closure date",
];

const reportTools = [
  {
    title: "Report Directory",
    description:
      "Organise submitted reports and complaints by category and status.",
    icon: ClipboardList,
  },
  {
    title: "Report Search",
    description:
      "Structure authorised searches across report records.",
    icon: Search,
  },
  {
    title: "Complaint Classification",
    description:
      "Organise reports using consistent complaint categories.",
    icon: Filter,
  },
  {
    title: "Evidence Assessment",
    description:
      "Structure controlled review of relevant supporting information.",
    icon: Eye,
  },
  {
    title: "Case Resolution",
    description:
      "Document authorised decisions and complaint outcomes.",
    icon: Scale,
  },
  {
    title: "Case History",
    description:
      "Preserve traceable records of report reviews and resolutions.",
    icon: History,
  },
];

const complaintPrinciples = [
  "Treat every complaint fairly and consistently.",
  "Protect the privacy of reporting and reported members.",
  "Do not assume allegations are proven before appropriate review.",
  "Restrict sensitive complaint information to authorised personnel.",
  "Document relevant evidence and the reasons for decisions.",
  "Escalate serious concerns through approved procedures.",
  "Provide appropriate communication about case progress where applicable.",
  "Maintain an auditable history of administrative decisions.",
  "Preserve case records according to approved retention policies.",
  "Provide appropriate review procedures for disputed decisions.",
];

export default function CommunityReportsPage() {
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
            COMMUNITY MANAGEMENT / REPORTS AND COMPLAINTS
          </div>

          <h1>Reports &amp; Complaints Management</h1>

          <p>
            A central administrative workspace designed
            to organise member reports, complaints,
            supporting information, investigation
            procedures, escalation processes and
            documented resolutions across VANTAGE X COMMUNITY.
          </p>

          <div className="workspace-status">
            <span />
            Reports administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Confidential and impartial complaint handling</strong>

            <p>
              Reports and complaints must be assessed
              fairly, with appropriate confidentiality
              and documented procedures. An allegation
              is not proof of misconduct. This workspace
              does not currently receive actual reports,
              contact members, investigate cases or
              apply restrictions to accounts.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                REPORT CLASSIFICATION
              </span>

              <h2>Report and complaint categories</h2>

              <p>
                Proposed classifications for organising
                different types of community concerns.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {reportCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  className="management-card"
                  key={category.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Proposed category</span>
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
                COMPLAINT LIFECYCLE
              </span>

              <h2>Report review and resolution stages</h2>

              <p>
                Proposed stages for structured complaint
                administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {reportStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <ClipboardList size={18} />

                <div>
                  <strong>{status.title}</strong>
                  <p>{status.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMPLAINT RECORDS
              </span>

              <h2>Proposed report information</h2>

              <p>
                Record categories for authorised
                complaint handling and administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {reportFields.map((field, index) => (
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
                ADMINISTRATIVE CAPABILITIES
              </span>

              <h2>Planned reporting tools</h2>

              <p>
                Future tools for authorised complaint
                administration and case management.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {reportTools.map((tool) => {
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
                COMPLAINT GOVERNANCE
              </span>

              <h2>Complaint handling standards</h2>

              <p>
                Principles for responsible, confidential
                and accountable complaint administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {complaintPrinciples.map((principle) => (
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

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live reports connected</h2>

          <p>
            Report submission, complaint queues,
            evidence records, investigation workflows,
            escalation, member notifications and case
            resolutions are not yet connected to the
            Community platform. Future implementation
            requires verified integrations and
            appropriate administrative permissions.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified reporting integration.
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
