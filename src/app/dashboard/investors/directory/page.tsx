
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  UserRound,
  UserCheck,
  ShieldCheck,
  Search,
  Contact,
  History,
  LockKeyhole,
  Database,
  Clock3,
  FileText,
  Building2,
  Mail,
} from "lucide-react";

const directoryAreas = [
  {
    title: "Investor Profiles",
    description:
      "Review investor profile information and registered account details.",
    icon: UserRound,
  },
  {
    title: "Account Verification",
    description:
      "Oversee the verification status of investor accounts and submitted information.",
    icon: UserCheck,
  },
  {
    title: "Investor Categories",
    description:
      "Organise investor classifications where supported by the existing platform.",
    icon: Contact,
  },
  {
    title: "Account Administration",
    description:
      "Review account status and authorised administrative controls.",
    icon: LockKeyhole,
  },
  {
    title: "Registration History",
    description:
      "Review available investor registration and account history.",
    icon: History,
  },
  {
    title: "Investor Information",
    description:
      "Access approved investor contact and membership information.",
    icon: FileText,
  },
];

const profileFields = [
  "Investor account reference",
  "Registered full name",
  "Verified contact information",
  "Registration date",
  "Account status",
  "Membership and platform permissions",
  "Verification history",
  "Relevant administrative records",
];

const directoryPrinciples = [
  "Only authorised administrators may access protected investor information.",
  "Investor personal information must remain confidential.",
  "Account changes must follow approved permissions.",
  "Verification decisions must be properly documented.",
  "Historical records must be preserved according to applicable policies.",
  "Investor accounts must not be modified without an authorised action.",
];

export default function InvestorDirectoryPage() {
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
            INVESTOR MANAGEMENT / ACCOUNT ADMINISTRATION
          </div>

          <h1>Investor Directory</h1>

          <p>
            A central administrative workspace for overseeing
            registered investors, account information, membership
            records, verification activities and investor account
            administration across the VANTAGE X ecosystem.
          </p>

          <div className="workspace-status">
            <span />
            Investor directory — integration verification pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Confidential investor information</strong>
            <p>
              This page currently provides an administrative
              interface structure only. It does not retrieve,
              expose, modify or create investor accounts.
              Existing authentication, investor records,
              database structures and access permissions
              must remain preserved.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DIRECTORY ADMINISTRATION
              </span>

              <h2>Investor management areas</h2>

              <p>
                The principal functions planned for authorised
                investor directory administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {directoryAreas.map((area) => {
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
                INVESTOR RECORD STRUCTURE
              </span>

              <h2>Investor profile information</h2>

              <p>
                Proposed categories of information for authorised
                administrative review, subject to the actual
                existing database structure.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {profileFields.map((field) => (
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
                INFORMATION PROTECTION
              </span>

              <h2>Directory security principles</h2>

              <p>
                Standards governing responsible access to
                investor account information.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {directoryPrinciples.map((principle) => (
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

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                INVESTOR RELATIONSHIPS
              </span>

              <h2>Administrative responsibilities</h2>

              <p>
                Future directory operations will support
                controlled investor account oversight.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <Building2 size={22} />
              </div>

              <h3>Membership Oversight</h3>

              <p>
                Review investor membership information and
                platform access assignments.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Mail size={22} />
              </div>

              <h3>Contact Information</h3>

              <p>
                Review approved investor contact details
                according to authorised access.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <History size={22} />
              </div>

              <h3>Account History</h3>

              <p>
                Review traceable registration and
                administrative history.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>Investor directory is awaiting connection</h2>

          <p>
            Before displaying real investor records, we will
            inspect the existing profile structure, authentication
            relationships and row-level security permissions.
            No new investor database or duplicate account system
            will be created.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Live investor records are not connected yet.</span>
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
