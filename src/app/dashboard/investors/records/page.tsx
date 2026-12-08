
import Link from "next/link";
import {
  ArrowLeft,
  Database,
  FileText,
  Receipt,
  ShieldCheck,
  ClipboardCheck,
  History,
  Search,
  LockKeyhole,
  FolderOpen,
  CheckCircle2,
  Clock3,
  FileCheck,
  Users,
} from "lucide-react";

const recordAreas = [
  {
    title: "Investment Records",
    description:
      "Organise authorised investment-related records and supporting information.",
    icon: Database,
  },
  {
    title: "Transaction Documentation",
    description:
      "Maintain supporting documents associated with verified transactions.",
    icon: Receipt,
  },
  {
    title: "Investor Agreements",
    description:
      "Organise agreements, signed documents and relevant contractual records.",
    icon: FileText,
  },
  {
    title: "Approval Records",
    description:
      "Maintain documented decisions and authorised approval history.",
    icon: ClipboardCheck,
  },
  {
    title: "Document Repository",
    description:
      "Provide a structured location for authorised investment documents.",
    icon: FolderOpen,
  },
  {
    title: "Record History",
    description:
      "Preserve traceable changes and administrative activity where available.",
    icon: History,
  },
];

const governanceRules = [
  "Restrict sensitive investment records to authorised administrators.",
  "Verify the source and accuracy of every submitted record.",
  "Preserve original documents and relevant supporting evidence.",
  "Record approvals and important administrative changes.",
  "Protect confidential investor and transaction information.",
  "Maintain appropriate retention and archival procedures.",
];

const documentTypes = [
  "Investment agreements",
  "Payment confirmations",
  "Investor correspondence",
  "Project-related documents",
  "Approval documentation",
  "Financial statements",
  "Compliance documentation",
  "Other supporting records",
];

export default function InvestmentRecordsPage() {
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
            INVESTOR MANAGEMENT / RECORDS & DOCUMENTATION
          </div>

          <h1>Investment Records</h1>

          <p>
            A central administrative workspace designed to
            organise investment records, transaction
            documentation, investor agreements, approvals
            and historical records across the VANTAGE X
            ecosystem.
          </p>

          <div className="workspace-status">
            <span />
            Records administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Confidentiality and record integrity</strong>
            <p>
              Investment records can contain sensitive
              financial and personal information. This page
              currently provides an administrative structure
              only. It does not access, upload, edit, delete
              or disclose existing investor records.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                RECORDS ADMINISTRATION
              </span>

              <h2>Management areas</h2>

              <p>
                The planned structure for managing
                investment-related records.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {recordAreas.map((area) => {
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
                RECORD CLASSIFICATION
              </span>

              <h2>Proposed document categories</h2>

              <p>
                Illustrative categories for future
                document organisation.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {documentTypes.map((type, index) => (
              <div
                className="information-row"
                key={type}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileCheck size={17} />

                <span>{type}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ACCESS CONTROL
              </span>

              <h2>Records protection standards</h2>

              <p>
                Recommended controls for responsible
                administration of confidential records.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {governanceRules.map((rule) => (
              <div
                className="information-row"
                key={rule}
              >
                <CheckCircle2 size={17} />
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ADMINISTRATIVE TOOLS
              </span>

              <h2>Planned records capabilities</h2>

              <p>
                Capabilities that can be introduced after
                database and security verification.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <Search size={22} />
              </div>

              <h3>Record Search</h3>

              <p>
                Find authorised records using appropriate
                reference numbers and classification filters.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <LockKeyhole size={22} />
              </div>

              <h3>Restricted Access</h3>

              <p>
                Apply role-based access to confidential
                investor and transaction information.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Users size={22} />
              </div>

              <h3>Investor Record Links</h3>

              <p>
                Associate records with the correct investor
                profile where authorised and verified.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live records connected</h2>

          <p>
            No investment records are being displayed
            because a verified data connection has not
            yet been implemented. Existing database
            structures, investor records and permissions
            will be preserved during future integration.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Awaiting verified records integration.</span>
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
