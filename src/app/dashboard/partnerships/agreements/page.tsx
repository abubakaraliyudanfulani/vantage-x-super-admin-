
import Link from "next/link";
import {
  ArrowLeft,
  FileCheck,
  FileText,
  Handshake,
  Building2,
  ShieldCheck,
  ClipboardCheck,
  Scale,
  Clock3,
  CheckCircle2,
  XCircle,
  History,
  CalendarDays,
  LockKeyhole,
  Users,
  BriefcaseBusiness,
  Database,
  AlertTriangle,
  RefreshCw,
  Search,
} from "lucide-react";

const agreementTypes = [
  {
    title: "Memorandum of Understanding",
    description:
      "Organise preliminary agreements documenting the intentions and proposed areas of collaboration between parties.",
    icon: FileText,
  },
  {
    title: "Strategic Partnership Agreement",
    description:
      "Structure agreements defining strategic objectives, responsibilities and collaboration arrangements.",
    icon: Handshake,
  },
  {
    title: "Business Collaboration Agreement",
    description:
      "Organise contractual arrangements governing specific business collaborations.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Development Agreement",
    description:
      "Manage proposed agreements relating to property, infrastructure and development initiatives.",
    icon: Building2,
  },
  {
    title: "Confidentiality Agreement",
    description:
      "Organise agreements intended to protect confidential information exchanged between parties.",
    icon: LockKeyhole,
  },
  {
    title: "Investment Partnership Agreement",
    description:
      "Structure investment-related contractual records subject to appropriate professional and legal review.",
    icon: Scale,
  },
];

const agreementStages = [
  {
    title: "Draft",
    description:
      "An agreement is being prepared and has not been submitted for formal review.",
  },
  {
    title: "Internal Review",
    description:
      "Relevant departments are examining the proposed agreement.",
  },
  {
    title: "Legal Review",
    description:
      "The agreement is undergoing appropriate legal assessment.",
  },
  {
    title: "Negotiation",
    description:
      "The parties are discussing proposed terms and conditions.",
  },
  {
    title: "Pending Approval",
    description:
      "The agreement awaits the required authorised decision.",
  },
  {
    title: "Approved",
    description:
      "The agreement has received the required internal authorisation.",
  },
  {
    title: "Executed",
    description:
      "The agreement has been formally signed by the relevant parties.",
  },
  {
    title: "Expired",
    description:
      "The agreement has reached its recorded expiry date.",
  },
  {
    title: "Terminated",
    description:
      "The agreement has been formally brought to an end.",
  },
  {
    title: "Archived",
    description:
      "The closed agreement is retained according to applicable records policies.",
  },
];

const proposedAgreementFields = [
  "Unique agreement reference",
  "Agreement title",
  "Agreement category",
  "Associated partner reference",
  "Participating organisation names",
  "Agreement purpose and objectives",
  "Scope of collaboration",
  "Responsibilities of each party",
  "Financial obligations, where applicable",
  "Confidentiality provisions",
  "Effective date",
  "Expiry or review date",
  "Approval reference",
  "Execution and signature records",
  "Agreement status",
  "Document storage reference",
  "Assigned relationship manager",
  "Renewal or termination history",
];

const agreementControls = [
  {
    title: "Agreement Preparation",
    description:
      "Organise draft agreements and supporting documentation.",
    icon: FileText,
  },
  {
    title: "Document Review",
    description:
      "Coordinate internal review and authorised legal assessment.",
    icon: Search,
  },
  {
    title: "Approval Governance",
    description:
      "Record required approvals before formal execution.",
    icon: ClipboardCheck,
  },
  {
    title: "Partner Association",
    description:
      "Associate agreements with the correct verified partner records.",
    icon: Users,
  },
  {
    title: "Renewal Monitoring",
    description:
      "Plan monitoring of agreement review and renewal dates.",
    icon: RefreshCw,
  },
  {
    title: "Agreement History",
    description:
      "Maintain traceable agreement changes and administrative events.",
    icon: History,
  },
];

const agreementStandards = [
  "Ensure each agreement has a unique reference.",
  "Identify all participating parties correctly.",
  "Document responsibilities and obligations clearly.",
  "Require appropriate legal review where necessary.",
  "Obtain authorised approval before execution.",
  "Restrict access to confidential contractual records.",
  "Maintain the latest approved agreement version.",
  "Record execution, renewal and termination events.",
  "Monitor expiry and review dates.",
  "Retain records according to approved legal and business policies.",
];

export default function PartnershipAgreementsPage() {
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
            PARTNERSHIP MANAGEMENT / AGREEMENTS
          </div>

          <h1>Partnership Agreements</h1>

          <p>
            A central agreement administration workspace
            designed to organise Memoranda of Understanding,
            strategic partnership agreements, business
            collaborations, development agreements,
            contractual reviews, approvals, execution,
            renewals and document records across VANTAGE X
            GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Agreement administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Contractual integrity and approval control</strong>

            <p>
              Agreements may create significant legal and
              financial obligations. Appropriate legal
              review, authorised approval, version control
              and secure recordkeeping should be established
              before agreements are executed. This workspace
              does not create, approve, sign or enforce
              actual legal agreements.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                AGREEMENT CLASSIFICATION
              </span>

              <h2>Types of partnership agreements</h2>

              <p>
                Proposed agreement categories for
                organising different business relationships.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {agreementTypes.map((type) => {
              const Icon = type.icon;

              return (
                <article
                  className="management-card"
                  key={type.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{type.title}</h3>

                  <p>{type.description}</p>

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
                AGREEMENT LIFECYCLE
              </span>

              <h2>Agreement status and review stages</h2>

              <p>
                A proposed lifecycle for managing
                agreements from preparation through
                execution and eventual closure.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {agreementStages.map((stage, index) => (
              <div
                className="information-row"
                key={stage.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileCheck size={17} />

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
                AGREEMENT RECORDS
              </span>

              <h2>Proposed agreement information structure</h2>

              <p>
                Information fields to consider when
                implementing the verified agreement
                management system.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedAgreementFields.map((field, index) => (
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
                AGREEMENT ADMINISTRATION
              </span>

              <h2>Management capabilities</h2>

              <p>
                Planned administrative tools for
                agreement lifecycle management.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {agreementControls.map((control) => {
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
                CONTRACTUAL GOVERNANCE
              </span>

              <h2>Agreement protection standards</h2>

              <p>
                Principles for responsible contractual
                administration and recordkeeping.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {agreementStandards.map((standard) => (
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

          <h2>No live agreement records connected</h2>

          <p>
            This workspace currently provides a proposed
            agreement management structure. It does not
            retrieve, upload, edit, approve, execute,
            renew or terminate actual agreements.
            Verified document storage, appropriate
            authorisation, legal review procedures and
            audit logging are required before operational
            use.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified agreement integration.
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
