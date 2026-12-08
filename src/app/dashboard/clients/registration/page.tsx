
import Link from "next/link";
import {
  ArrowLeft,
  UserPlus,
  UserRound,
  Building2,
  ClipboardList,
  FileCheck,
  ShieldCheck,
  CheckCircle2,
  Clock3,
  Database,
  FileText,
  Mail,
  Phone,
  LockKeyhole,
  History,
  BadgeCheck,
  BriefcaseBusiness,
  AlertCircle,
} from "lucide-react";

const registrationAreas = [
  {
    title: "Individual Registration",
    description:
      "Organise the proposed registration process for individual clients.",
    icon: UserRound,
  },
  {
    title: "Corporate Registration",
    description:
      "Structure registration procedures for companies and other organisations.",
    icon: Building2,
  },
  {
    title: "Registration Review",
    description:
      "Organise the examination of submitted registration information.",
    icon: ClipboardList,
  },
  {
    title: "Identity Verification",
    description:
      "Provide a controlled framework for appropriate identity verification.",
    icon: FileCheck,
  },
  {
    title: "Registration Approval",
    description:
      "Structure authorised decisions before activating new client accounts.",
    icon: BadgeCheck,
  },
  {
    title: "Registration History",
    description:
      "Maintain traceable registration decisions and administrative records.",
    icon: History,
  },
];

const registrationRequirements = [
  "Applicant's full name or registered organisation name",
  "Valid contact information",
  "Appropriate client category",
  "Relevant identity or organisation documentation",
  "Required service or engagement information",
  "Acceptance of applicable terms and conditions",
  "Authorised verification and review",
];

const registrationStages = [
  "Registration initiated",
  "Information submitted",
  "Awaiting verification",
  "Under administrative review",
  "Approved for registration",
  "Client account activated",
  "Registration declined or archived",
];

const registrationControls = [
  "Verify submitted information before approving registration.",
  "Protect personal and corporate information.",
  "Prevent unauthorised account creation and activation.",
  "Maintain appropriate administrator approval records.",
  "Avoid duplicate or misleading client records.",
  "Preserve existing client accounts and historical information.",
];

export default function ClientRegistrationPage() {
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
            CLIENT MANAGEMENT / REGISTRATION
          </div>

          <h1>Client Registration</h1>

          <p>
            A dedicated administrative workspace for
            organising individual and corporate client
            registration, onboarding requirements,
            identity verification, approval procedures
            and account activation across
            VANTAGE X GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Client registration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>
              Secure client onboarding and registration
            </strong>

            <p>
              This page currently presents a proposed
              registration administration structure.
              It does not register clients, create accounts,
              verify identities or activate memberships.
              Existing registration systems and records
              must be preserved during future integration.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                REGISTRATION ADMINISTRATION
              </span>

              <h2>Registration management areas</h2>

              <p>
                Planned capabilities for organising
                the complete client registration process.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {registrationAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  className="management-card"
                  key={area.title}
                >
                  <div className="card-top">
                    <div className="area-icon">
                      <Icon size={22} />
                    </div>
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
                REGISTRATION REQUIREMENTS
              </span>

              <h2>Proposed onboarding requirements</h2>

              <p>
                Illustrative information and checks
                for future client registration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {registrationRequirements.map((requirement, index) => (
              <div
                className="information-row"
                key={requirement}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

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
                REGISTRATION LIFECYCLE
              </span>

              <h2>Proposed registration stages</h2>

              <p>
                An illustrative workflow for future
                client onboarding and account activation.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {registrationStages.map((stage, index) => (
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
                REGISTRATION TOOLS
              </span>

              <h2>Planned onboarding capabilities</h2>

              <p>
                Proposed tools to be introduced after
                the required systems and permissions
                have been verified.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <UserPlus size={22} />
              </div>

              <h3>New Client Registration</h3>

              <p>
                Provide a controlled registration
                process for eligible new clients.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Mail size={22} />
              </div>

              <h3>Contact Verification</h3>

              <p>
                Introduce appropriate verification
                of client email addresses and contacts.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Phone size={22} />
              </div>

              <h3>Contact Information</h3>

              <p>
                Organise verified client contact
                information and communication references.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <FileText size={22} />
              </div>

              <h3>Supporting Documents</h3>

              <p>
                Structure authorised submission
                and examination of registration documents.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <BriefcaseBusiness size={22} />
              </div>

              <h3>Client Onboarding</h3>

              <p>
                Organise approved client onboarding
                and relevant service introductions.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <LockKeyhole size={22} />
              </div>

              <h3>Account Activation Control</h3>

              <p>
                Restrict account activation to
                authorised and verified procedures.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                REGISTRATION GOVERNANCE
              </span>

              <h2>Onboarding security standards</h2>

              <p>
                Recommended safeguards for reliable
                and accountable client registration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {registrationControls.map((control) => (
              <div
                className="information-row"
                key={control}
              >
                <ShieldCheck size={17} />
                <span>{control}</span>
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

              <h2>Registration accountability</h2>

              <p>
                Additional controls for responsible
                client onboarding.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <ShieldCheck size={22} />
              </div>

              <h3>Identity Protection</h3>

              <p>
                Protect submitted identity information
                through appropriate access controls.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <AlertCircle size={22} />
              </div>

              <h3>Incomplete Registrations</h3>

              <p>
                Identify missing information and
                structure authorised follow-up procedures.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Database size={22} />
              </div>

              <h3>Record Preservation</h3>

              <p>
                Preserve registration records and
                existing client account information.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <History size={22} />
              </div>

              <h3>Decision History</h3>

              <p>
                Maintain traceable records of
                registration reviews and decisions.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live registration service connected</h2>

          <p>
            This workspace does not currently create
            client accounts, verify identities, upload
            registration documents or change existing
            records. Future integration will require
            verified authentication, database structures
            and authorised registration permissions.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified registration integration.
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
