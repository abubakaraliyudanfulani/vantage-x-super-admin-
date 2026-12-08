
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  ShieldAlert,
  Flag,
  FileText,
  Video,
  Image,
  MessageCircle,
  Search,
  ClipboardCheck,
  Clock3,
  CheckCircle2,
  History,
  LockKeyhole,
  AlertTriangle,
  Eye,
  Users,
  Database,
  Scale,
  Gavel,
  Filter,
  Archive,
} from "lucide-react";

const moderationAreas = [
  {
    title: "Post Moderation",
    description:
      "Review reported and submitted text posts against applicable community policies.",
    icon: FileText,
  },
  {
    title: "Video Moderation",
    description:
      "Structure review procedures for short-form videos and other uploaded video content.",
    icon: Video,
  },
  {
    title: "Image Moderation",
    description:
      "Review reported photographs, graphics and image-based publications.",
    icon: Image,
  },
  {
    title: "Comment Moderation",
    description:
      "Organise review of comments, discussions and reported interactions.",
    icon: MessageCircle,
  },
  {
    title: "Member Reports",
    description:
      "Receive and organise reports submitted by community members.",
    icon: Flag,
  },
  {
    title: "Policy Enforcement",
    description:
      "Structure authorised moderation decisions and policy enforcement procedures.",
    icon: Gavel,
  },
];

const moderationCategories = [
  {
    title: "Harassment and Abuse",
    description:
      "Reports involving targeted harassment, intimidation or abusive behaviour.",
  },
  {
    title: "Spam and Misleading Content",
    description:
      "Unwanted repetitive content, deceptive promotions and misleading material.",
  },
  {
    title: "Impersonation",
    description:
      "Reports concerning misleading identities or unauthorised representation.",
  },
  {
    title: "Privacy Violations",
    description:
      "Content that may expose confidential or private personal information.",
  },
  {
    title: "Intellectual Property",
    description:
      "Reports involving potential copyright or other intellectual property concerns.",
  },
  {
    title: "Other Policy Concerns",
    description:
      "Other reported matters requiring review under applicable platform policies.",
  },
];

const moderationStages = [
  {
    title: "Report Submitted",
    description:
      "A community report or moderation concern is received.",
  },
  {
    title: "Initial Assessment",
    description:
      "The report is checked for completeness and appropriate classification.",
  },
  {
    title: "Under Investigation",
    description:
      "An authorised reviewer examines the relevant information.",
  },
  {
    title: "Decision Review",
    description:
      "The proposed moderation outcome is assessed under applicable policies.",
  },
  {
    title: "Decision Recorded",
    description:
      "An authorised decision and its supporting reason are documented.",
  },
  {
    title: "Case Closed",
    description:
      "The case is concluded or archived according to retention requirements.",
  },
];

const moderationRecordFields = [
  "Moderation case ID",
  "Reported content reference",
  "Reporting member reference",
  "Content creator reference",
  "Report category",
  "Date received",
  "Assigned reviewer",
  "Investigation notes reference",
  "Applicable policy reference",
  "Decision and supporting reason",
  "Action authorisation reference",
  "Appeal or review status",
  "Case resolution date",
  "Audit history reference",
];

const moderationTools = [
  {
    title: "Moderation Queue",
    description:
      "Organise reports and cases awaiting authorised assessment.",
    icon: ClipboardCheck,
  },
  {
    title: "Report Search",
    description:
      "Structure authorised searches across moderation case records.",
    icon: Search,
  },
  {
    title: "Case Classification",
    description:
      "Organise reports by policy category and review priority.",
    icon: Filter,
  },
  {
    title: "Evidence Review",
    description:
      "Structure controlled access to relevant content and case information.",
    icon: Eye,
  },
  {
    title: "Decision Records",
    description:
      "Maintain documented moderation decisions and their authorisation.",
    icon: Scale,
  },
  {
    title: "Case History",
    description:
      "Preserve traceable moderation activity and resolution history.",
    icon: History,
  },
];

const moderationStandards = [
  "Apply community policies consistently and fairly.",
  "Do not treat an unverified report as proof of a violation.",
  "Protect the identity and privacy of reporting members.",
  "Restrict sensitive case information to authorised personnel.",
  "Document the reasons supporting significant moderation decisions.",
  "Provide appropriate review or appeal procedures where applicable.",
  "Preserve relevant evidence according to approved retention policies.",
  "Separate investigation, approval and enforcement responsibilities where required.",
  "Protect legitimate expression while enforcing applicable platform policies.",
  "Record administrative moderation actions in an auditable manner.",
];

export default function CommunityModerationPage() {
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
            COMMUNITY MANAGEMENT / TRUST AND SAFETY
          </div>

          <h1>Community Content Moderation</h1>

          <p>
            A central moderation administration workspace
            designed to organise content reports,
            investigations, policy assessments,
            moderation decisions, case history and
            community protection procedures.
          </p>

          <div className="workspace-status">
            <span />
            Moderation administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Fair, accountable and responsible moderation</strong>

            <p>
              Moderation decisions should be based on
              documented policies, relevant evidence
              and authorised review procedures. A report
              alone does not establish that a violation
              occurred. This workspace does not currently
              review, remove, restrict or restore actual
              Community content.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                MODERATION OPERATIONS
              </span>

              <h2>Moderation management areas</h2>

              <p>
                Proposed administrative areas for
                community content safety and review.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {moderationAreas.map((area) => {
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
                REPORT CLASSIFICATION
              </span>

              <h2>Moderation report categories</h2>

              <p>
                Proposed categories for organising
                reported content and safety concerns.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {moderationCategories.map((category, index) => (
              <div
                className="information-row"
                key={category.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Flag size={18} />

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
                CASE MANAGEMENT
              </span>

              <h2>Moderation review lifecycle</h2>

              <p>
                A proposed case workflow for structured
                moderation assessment and resolution.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {moderationStages.map((stage, index) => (
              <div
                className="information-row"
                key={stage.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <ClipboardCheck size={18} />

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
                MODERATION RECORDS
              </span>

              <h2>Proposed moderation case information</h2>

              <p>
                Information categories for authorised
                moderation case administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {moderationRecordFields.map((field, index) => (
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

              <h2>Planned moderation tools</h2>

              <p>
                Future capabilities for authorised
                moderation administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {moderationTools.map((tool) => {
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
                TRUST AND SAFETY GOVERNANCE
              </span>

              <h2>Moderation protection standards</h2>

              <p>
                Principles for fair and accountable
                community moderation.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {moderationStandards.map((standard) => (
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

          <h2>No live moderation system connected</h2>

          <p>
            Moderation queues, reports, investigations,
            evidence review, enforcement actions and
            appeals are not yet connected to the
            Community platform. Future implementation
            requires verified database access, appropriate
            permissions, documented policies and audit controls.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified moderation integration.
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
      
