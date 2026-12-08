
import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  ClipboardCheck,
  Clock3,
  CheckCircle2,
  XCircle,
  Archive,
  ShieldCheck,
  Search,
  Database,
  History,
  UserCheck,
} from "lucide-react";

const applicationStages = [
  {
    title: "Submitted",
    description:
      "Applications received and awaiting initial administrative review.",
    icon: FileText,
  },
  {
    title: "Under Review",
    description:
      "Applications undergoing eligibility and information assessment.",
    icon: Search,
  },
  {
    title: "Approved",
    description:
      "Applications formally approved by an authorised administrator.",
    icon: CheckCircle2,
  },
  {
    title: "Rejected",
    description:
      "Applications declined with an appropriate recorded decision.",
    icon: XCircle,
  },
  {
    title: "Archived",
    description:
      "Historical applications retained for authorised reference.",
    icon: Archive,
  },
];

const reviewRequirements = [
  "Review the submitted application information.",
  "Verify the applicant's identity where required.",
  "Assess the completeness of the application.",
  "Record the review decision and relevant notes.",
  "Require appropriate authorisation for approval or rejection.",
  "Preserve historical application and review records.",
  "Apply existing reapplication rules consistently.",
];

const proposedRecordFields = [
  "Application reference",
  "Applicant information",
  "Submission date",
  "Application status",
  "Assigned reviewer",
  "Review notes",
  "Decision history",
  "Archive and reapplication history",
];

export default function InvestorApplicationsPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/investors"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Investor Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            INVESTOR MANAGEMENT / APPLICATION ADMINISTRATION
          </div>

          <h1>Investor Applications</h1>

          <p>
            A dedicated administrative workspace for overseeing
            investor applications, reviewing submissions,
            maintaining decision records and monitoring the
            application lifecycle across VANTAGE X GROUP LTD.
          </p>

          <div className="workspace-status">
            <span />
            Application administration — connection verification pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Existing application system protection</strong>
            <p>
              This page is currently an administrative interface
              structure. It does not retrieve, approve, reject,
              archive or modify actual investor applications.
              Existing application records, review notes,
              reapplication rules and database structures must
              remain preserved.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                APPLICATION LIFECYCLE
              </span>

              <h2>Application stages</h2>

              <p>
                A structured overview of the application statuses
                used for administrative oversight.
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
                  <div className="card-top">
                    <div className="area-icon">
                      <Icon size={22} />
                    </div>
                  </div>

                  <h3>{stage.title}</h3>

                  <p>{stage.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Live records not connected</span>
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
                ADMINISTRATIVE REVIEW
              </span>

              <h2>Review procedure</h2>

              <p>
                Recommended controls for transparent and
                accountable application assessment.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {reviewRequirements.map((requirement) => (
              <div
                className="information-row"
                key={requirement}
              >
                <ClipboardCheck size={17} />
                <span>{requirement}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                APPLICATION RECORDS
              </span>

              <h2>Proposed record information</h2>

              <p>
                Information that authorised administrators may
                need to review, subject to the existing database
                structure and access permissions.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedRecordFields.map((field) => (
              <div
                className="information-row"
                key={field}
              >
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
                ACCOUNTABILITY
              </span>

              <h2>Decision and history controls</h2>

              <p>
                Important controls for maintaining trustworthy
                application administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <UserCheck size={22} />
              </div>

              <h3>Reviewer Accountability</h3>

              <p>
                Identify authorised administrators responsible
                for application reviews and decisions.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <History size={22} />
              </div>

              <h3>Decision History</h3>

              <p>
                Maintain a traceable history of application
                status changes and administrative decisions.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Archive size={22} />
              </div>

              <h3>Application Archives</h3>

              <p>
                Preserve historical application information
                according to approved retention policies.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>Application records are awaiting secure connection</h2>

          <p>
            The next integration stage will inspect the existing
            Investor Portal application schema and its permissions
            before implementing any live application administration.
            No database changes are being made by this page.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Existing investor application data remains untouched.</span>
          </div>
        </section>

        <footer className="workspace-footer">
          <span>VANTAGE X GROUP LTD — Estates & Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </footer>
      </div>
    </main>
  );
    }
  
