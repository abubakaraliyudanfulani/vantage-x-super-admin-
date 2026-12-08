
import Link from "next/link";
import {
  ArrowLeft,
  FolderOpen,
  FileText,
  FileCheck,
  ShieldCheck,
  LockKeyhole,
  Files,
  ClipboardCheck,
  History,
  Search,
  Users,
  Upload,
  Download,
  Database,
  Clock3,
  CheckCircle2,
  FileSearch,
  Archive,
} from "lucide-react";

const documentAreas = [
  {
    title: "Investor Document Directory",
    description:
      "Organise investor-related documents within a structured administrative directory.",
    icon: FolderOpen,
  },
  {
    title: "Identity Documentation",
    description:
      "Provide a controlled structure for authorised identity verification records.",
    icon: Users,
  },
  {
    title: "Investment Agreements",
    description:
      "Organise investment agreements, contractual documents and supporting records.",
    icon: FileText,
  },
  {
    title: "Document Verification",
    description:
      "Structure document review, verification and approval procedures.",
    icon: FileCheck,
  },
  {
    title: "Document Access Control",
    description:
      "Plan restricted access to confidential investor documents.",
    icon: LockKeyhole,
  },
  {
    title: "Document History",
    description:
      "Maintain traceable document activity and administrative history.",
    icon: History,
  },
];

const documentCategories = [
  "Identity and verification documents",
  "Investor registration documents",
  "Investment agreements",
  "Financial supporting documents",
  "Project-related documentation",
  "Compliance and regulatory documents",
  "Signed forms and declarations",
  "Other authorised supporting files",
];

const documentControls = [
  "Verify document ownership and authenticity where required.",
  "Restrict confidential documents to authorised administrators.",
  "Protect sensitive personal and financial information.",
  "Maintain appropriate document review and approval records.",
  "Apply secure retention and archival procedures.",
  "Record authorised document access and administrative changes.",
];

const documentLifecycle = [
  "Submitted",
  "Awaiting review",
  "Under verification",
  "Verified",
  "Rejected",
  "Archived",
];

export default function InvestorDocumentsPage() {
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
            INVESTOR MANAGEMENT / DOCUMENTS & VERIFICATION
          </div>

          <h1>Investor Documents</h1>

          <p>
            A central document administration workspace
            designed to organise investor documentation,
            identity verification records, agreements,
            supporting files, document reviews and secure
            document management across VANTAGE X GROUP LTD.
          </p>

          <div className="workspace-status">
            <span />
            Document administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Investor document security</strong>
            <p>
              Investor documents may contain highly
              confidential personal, identity and financial
              information. This page currently provides
              a management structure only. It does not
              upload, download, retrieve, modify or delete
              existing documents.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DOCUMENT ADMINISTRATION
              </span>

              <h2>Document management areas</h2>

              <p>
                The planned capabilities for investor
                document administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {documentAreas.map((area) => {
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
                DOCUMENT CLASSIFICATION
              </span>

              <h2>Proposed document categories</h2>

              <p>
                Illustrative categories for future
                investor document organisation.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {documentCategories.map((category, index) => (
              <div
                className="information-row"
                key={category}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileText size={17} />

                <span>{category}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DOCUMENT REVIEW
              </span>

              <h2>Proposed document lifecycle</h2>

              <p>
                An illustrative workflow for future
                document review and administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {documentLifecycle.map((stage, index) => (
              <div
                className="information-row"
                key={stage}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <ClipboardCheck size={17} />

                <span>{stage}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DOCUMENT GOVERNANCE
              </span>

              <h2>Security and administration standards</h2>

              <p>
                Recommended safeguards for responsible
                investor document management.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {documentControls.map((control) => (
              <div
                className="information-row"
                key={control}
              >
                <CheckCircle2 size={17} />
                <span>{control}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE DOCUMENT TOOLS
              </span>

              <h2>Planned document capabilities</h2>

              <p>
                Tools that may be introduced after
                storage, permissions and security
                integrations are verified.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <Upload size={22} />
              </div>

              <h3>Secure Document Upload</h3>

              <p>
                Introduce controlled document submission
                through authorised storage services.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Download size={22} />
              </div>

              <h3>Authorised Downloads</h3>

              <p>
                Provide secure access to documents
                according to verified permissions.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Search size={22} />
              </div>

              <h3>Document Search</h3>

              <p>
                Locate authorised documents using
                appropriate references and filters.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Archive size={22} />
              </div>

              <h3>Document Archiving</h3>

              <p>
                Preserve historical documents under
                appropriate retention procedures.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <FileSearch size={22} />
              </div>

              <h3>Document Review</h3>

              <p>
                Organise authorised document examination,
                verification and review decisions.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Files size={22} />
              </div>

              <h3>Document Organisation</h3>

              <p>
                Structure investor files by appropriate
                categories, references and permissions.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live document storage connected</h2>

          <p>
            This workspace is not currently connected
            to an investor document repository or file
            storage service. Existing documents and
            storage arrangements will be preserved.
            Future integration will require verified
            storage permissions, secure access controls
            and appropriate document handling procedures.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Awaiting verified document integration.</span>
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
