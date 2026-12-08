
import Link from "next/link";
import {
  ArrowLeft,
  ClipboardCheck,
  FileText,
  Handshake,
  Building2,
  Users,
  Clock3,
  CheckCircle2,
  XCircle,
  Search,
  ShieldCheck,
  History,
  AlertCircle,
  Target,
  BriefcaseBusiness,
  Globe,
  Database,
  CalendarDays,
} from "lucide-react";

const applicationStages = [
  {
    title: "Submitted",
    description:
      "A partnership proposal has been received and awaits preliminary assessment.",
    icon: FileText,
  },
  {
    title: "Under Preliminary Review",
    description:
      "The application is being examined for completeness and basic eligibility.",
    icon: Search,
  },
  {
    title: "Due Diligence",
    description:
      "The proposed partner and relevant organisational information are being verified.",
    icon: ShieldCheck,
  },
  {
    title: "Business Evaluation",
    description:
      "The proposal is assessed against strategic objectives and potential value.",
    icon: Target,
  },
  {
    title: "Agreement Preparation",
    description:
      "Suitable proposals may proceed to documentation and agreement preparation.",
    icon: FileText,
  },
  {
    title: "Approved",
    description:
      "An authorised decision has been recorded following the required review.",
    icon: CheckCircle2,
  },
  {
    title: "Rejected",
    description:
      "The proposal has not been approved, with an appropriate decision record.",
    icon: XCircle,
  },
  {
    title: "Archived",
    description:
      "The application has been closed and retained according to applicable records policies.",
    icon: History,
  },
];

const applicationCategories = [
  {
    title: "Corporate Partnership",
    description:
      "Applications from registered companies and established business organisations.",
    icon: Building2,
  },
  {
    title: "Strategic Partnership",
    description:
      "Proposals involving long-term collaboration and shared business objectives.",
    icon: Handshake,
  },
  {
    title: "Investment Partnership",
    description:
      "Proposals involving investment relationships, subject to appropriate review.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Development Partnership",
    description:
      "Applications involving property, infrastructure or development initiatives.",
    icon: Target,
  },
  {
    title: "Institutional Partnership",
    description:
      "Proposals from institutions, professional bodies and other organisations.",
    icon: Globe,
  },
  {
    title: "Individual Business Partner",
    description:
      "Applications from individuals proposing professional or commercial collaboration.",
    icon: Users,
  },
];

const reviewRequirements = [
  "Application information is complete and internally consistent.",
  "Applicant identity and contact information are reviewed.",
  "Organisation registration details are checked where applicable.",
  "The proposed partnership objectives are clearly documented.",
  "Potential business benefits and risks are assessed.",
  "Relevant due diligence requirements are completed.",
  "Confidentiality and information protection requirements are considered.",
  "Approval decisions are made by appropriately authorised personnel.",
];

const proposedFields = [
  "Application reference number",
  "Applicant full name",
  "Organisation or business name",
  "Official contact information",
  "Partnership category",
  "Business sector",
  "Proposed collaboration objectives",
  "Description of proposed contribution",
  "Supporting documents",
  "Application submission date",
  "Review status",
  "Assigned reviewer",
  "Internal review notes",
  "Approval or rejection decision",
  "Decision date",
];

const administrativeControls = [
  {
    title: "Application Review",
    description:
      "Organise application assessment and reviewer responsibilities.",
  },
  {
    title: "Due Diligence",
    description:
      "Structure identity, organisation and business verification procedures.",
  },
  {
    title: "Decision Records",
    description:
      "Maintain documented approval, rejection and closure decisions.",
  },
  {
    title: "Application History",
    description:
      "Plan traceable records of review activities and status changes.",
  },
  {
    title: "Document Verification",
    description:
      "Organise the review of supporting documents and evidence.",
  },
  {
    title: "Authorisation",
    description:
      "Restrict sensitive decisions to appropriately authorised administrators.",
  },
];

export default function PartnershipApplicationsPage() {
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
            PARTNERSHIP MANAGEMENT / APPLICATIONS
          </div>

          <h1>Partnership Applications</h1>

          <p>
            A central administrative workspace for
            organising partnership proposals, applicant
            information, preliminary assessments, due
            diligence, business evaluation, agreement
            preparation and authorised application
            decisions across VANTAGE X GROUP LTD —
            Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Application management — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Responsible partnership assessment</strong>

            <p>
              Partnership applications may involve
              confidential business information and
              important commercial decisions. Appropriate
              verification, due diligence, reviewer
              accountability and authorised approval
              procedures should be established before
              connecting live application records.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                APPLICATION CATEGORIES
              </span>

              <h2>Types of partnership applications</h2>

              <p>
                A proposed classification framework for
                incoming partnership proposals.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {applicationCategories.map((category) => {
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
                APPLICATION LIFECYCLE
              </span>

              <h2>Partnership application stages</h2>

              <p>
                A proposed review process from submission
                through final administrative closure.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {applicationStages.map((stage) => {
              const Icon = stage.icon;

              return (
                <article
                  className="management-card"
                  key={stage.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{stage.title}</h3>

                  <p>{stage.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                APPLICATION INFORMATION
              </span>

              <h2>Proposed application record structure</h2>

              <p>
                Information fields to consider when
                designing the verified partnership
                application database.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedFields.map((field, index) => (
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
                REVIEW GOVERNANCE
              </span>

              <h2>Application assessment requirements</h2>

              <p>
                Proposed checks for maintaining a
                consistent and accountable assessment
                process.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {reviewRequirements.map((requirement) => (
              <div
                className="information-row"
                key={requirement}
              >
                <CheckCircle2 size={17} />
                <span>{requirement}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ADMINISTRATIVE OVERSIGHT
              </span>

              <h2>Application management controls</h2>

              <p>
                Planned administrative capabilities for
                the partnership application lifecycle.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {administrativeControls.map((control) => (
              <article
                className="management-card"
                key={control.title}
              >
                <div className="area-icon">
                  <ClipboardCheck size={22} />
                </div>

                <h3>{control.title}</h3>

                <p>{control.description}</p>

                <div className="card-bottom">
                  <span className="pending-dot" />
                  <span>Not connected</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live partnership applications connected</h2>

          <p>
            This page currently presents the proposed
            application management framework. It does
            not retrieve, approve, reject, edit or archive
            real partnership applications. Database
            integration, access permissions, document
            storage and audit logging must be verified
            before operational use.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified application integration.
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
