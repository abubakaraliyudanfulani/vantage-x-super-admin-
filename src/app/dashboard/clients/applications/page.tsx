
import Link from "next/link";
import {
  ArrowLeft,
  ClipboardList,
  FileCheck,
  Clock3,
  CheckCircle2,
  XCircle,
  Archive,
  ShieldCheck,
  Search,
  UserRound,
  Building2,
  CalendarDays,
  History,
  Database,
  FileText,
  ClipboardCheck,
  AlertCircle,
} from "lucide-react";

const applicationStages = [
  {
    title: "Submitted",
    description:
      "A client application has been received and is awaiting administrative review.",
    icon: ClipboardList,
  },
  {
    title: "Under Review",
    description:
      "An authorised administrator is examining the submitted application.",
    icon: Search,
  },
  {
    title: "Awaiting Information",
    description:
      "Additional information or supporting documentation may be required.",
    icon: AlertCircle,
  },
  {
    title: "Approved",
    description:
      "The application has received the required approval.",
    icon: CheckCircle2,
  },
  {
    title: "Rejected",
    description:
      "The application has not been approved, with an appropriate decision record.",
    icon: XCircle,
  },
  {
    title: "Archived",
    description:
      "The application has been moved into an authorised historical record.",
    icon: Archive,
  },
];

const applicationTypes = [
  "Individual client application",
  "Corporate client application",
  "Property purchase enquiry",
  "Property sales or listing application",
  "Real estate service application",
  "Business development service application",
  "Corporate services application",
  "Strategic service engagement application",
];

const reviewRequirements = [
  "Confirm that the application contains the required information.",
  "Review the applicant's identity and contact information where appropriate.",
  "Examine relevant supporting documents.",
  "Identify incomplete, inconsistent or unclear information.",
  "Apply the appropriate approval authority.",
  "Record the decision and reasons for administrative accountability.",
];

const proposedRecordFields = [
  "Application reference",
  "Applicant name or organisation",
  "Application category",
  "Submission date",
  "Review status",
  "Assigned administrator",
  "Review notes",
  "Decision date",
  "Supporting document references",
];

export default function ClientApplicationsPage() {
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
            CLIENT MANAGEMENT / APPLICATIONS
          </div>

          <h1>Client Applications</h1>

          <p>
            A dedicated administrative workspace for
            organising client applications, reviewing
            submitted information, tracking application
            progress, managing approval decisions and
            maintaining accountable application records
            across VANTAGE X GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Application management — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>
              Responsible application review and administration
            </strong>

            <p>
              This page currently presents a proposed
              application management structure. It does
              not retrieve, approve, reject, modify or
              archive real client applications. Existing
              client application records and workflows
              must be preserved during future integration.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                APPLICATION ADMINISTRATION
              </span>

              <h2>Application management areas</h2>

              <p>
                The planned capabilities for reviewing
                and administering client applications.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <ClipboardList size={22} />
              </div>

              <h3>Application Register</h3>

              <p>
                A central register for authorised
                access to submitted client applications.
              </p>

              <div className="card-bottom">
                <span className="pending-dot" />
                <span>Integration pending</span>
              </div>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Search size={22} />
              </div>

              <h3>Application Review</h3>

              <p>
                Organise administrative examination
                of applicant information and requirements.
              </p>

              <div className="card-bottom">
                <span className="pending-dot" />
                <span>Integration pending</span>
              </div>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <FileCheck size={22} />
              </div>

              <h3>Verification</h3>

              <p>
                Structure identity, eligibility and
                supporting document verification procedures.
              </p>

              <div className="card-bottom">
                <span className="pending-dot" />
                <span>Integration pending</span>
              </div>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <ClipboardCheck size={22} />
              </div>

              <h3>Approval Decisions</h3>

              <p>
                Provide a controlled structure for
                authorised application decisions.
              </p>

              <div className="card-bottom">
                <span className="pending-dot" />
                <span>Integration pending</span>
              </div>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <History size={22} />
              </div>

              <h3>Review History</h3>

              <p>
                Maintain traceable records of reviews,
                administrative decisions and changes.
              </p>

              <div className="card-bottom">
                <span className="pending-dot" />
                <span>Integration pending</span>
              </div>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Archive size={22} />
              </div>

              <h3>Application Archive</h3>

              <p>
                Organise historical application records
                under appropriate retention procedures.
              </p>

              <div className="card-bottom">
                <span className="pending-dot" />
                <span>Integration pending</span>
              </div>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                APPLICATION CLASSIFICATION
              </span>

              <h2>Proposed application categories</h2>

              <p>
                Illustrative categories for classifying
                different client application types.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {applicationTypes.map((type, index) => (
              <div
                className="information-row"
                key={type}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileText size={17} />

                <span>{type}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                APPLICATION LIFECYCLE
              </span>

              <h2>Proposed application stages</h2>

              <p>
                An illustrative workflow for future
                client application administration.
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
                APPLICATION REVIEW STANDARDS
              </span>

              <h2>Administrative review requirements</h2>

              <p>
                Recommended checks for consistent,
                fair and accountable application assessment.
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
                APPLICATION RECORD STRUCTURE
              </span>

              <h2>Proposed application information</h2>

              <p>
                Illustrative information fields that
                may be used after the existing database
                structure has been verified.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedRecordFields.map((field, index) => (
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
                ADMINISTRATIVE RESPONSIBILITY
              </span>

              <h2>Application oversight</h2>

              <p>
                Recommended accountability principles
                for future application administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <UserRound size={22} />
              </div>

              <h3>Applicant Identification</h3>

              <p>
                Maintain appropriate applicant
                identification and application references.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Building2 size={22} />
              </div>

              <h3>Organisation Applications</h3>

              <p>
                Provide appropriate review procedures
                for corporate and institutional applicants.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <CalendarDays size={22} />
              </div>

              <h3>Review Scheduling</h3>

              <p>
                Plan review responsibilities and
                application follow-up activities.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <ShieldCheck size={22} />
              </div>

              <h3>Decision Accountability</h3>

              <p>
                Ensure application decisions follow
                authorised procedures and are traceable.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live client applications connected</h2>

          <p>
            This workspace is not currently retrieving
            or modifying client applications. No real
            application has been approved, rejected,
            changed or archived through this page.
            Future integration will use verified
            database structures and existing permission
            controls.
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
      
