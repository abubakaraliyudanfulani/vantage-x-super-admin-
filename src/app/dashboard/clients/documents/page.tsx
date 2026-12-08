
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
  Building2,
  BriefcaseBusiness,
} from "lucide-react";

const documentAreas = [
  {
    title: "Client Document Directory",
    description:
      "Organise authorised client documents within a structured administrative directory.",
    icon: FolderOpen,
  },
  {
    title: "Identity Documentation",
    description:
      "Provide a controlled structure for client identity and verification records.",
    icon: Users,
  },
  {
    title: "Corporate Documentation",
    description:
      "Organise relevant company registration and institutional supporting documents.",
    icon: Building2,
  },
  {
    title: "Service Agreements",
    description:
      "Structure agreements, contractual documents and approved service records.",
    icon: FileText,
  },
  {
    title: "Document Verification",
    description:
      "Organise authorised document review, verification and approval procedures.",
    icon: FileCheck,
  },
  {
    title: "Document Access Control",
    description:
      "Plan restricted access to confidential client documentation.",
    icon: LockKeyhole,
  },
  {
    title: "Document History",
    description:
      "Maintain traceable records of authorised document activities.",
    icon: History,
  },
  {
    title: "Project Documentation",
    description:
      "Organise supporting files associated with authorised client projects.",
    icon: BriefcaseBusiness,
  },
];

const documentCategories = [
  "Identity and verification documents",
  "Client registration documents",
  "Corporate registration documents",
  "Service agreements and contracts",
  "Property-related documents",
  "Project supporting documents",
  "Financial supporting documents",
  "Compliance and regulatory documents",
  "Signed forms and declarations",
  "Other authorised supporting files",
];

const documentLifecycle = [
  "Submitted",
  "Awaiting review",
  "Under verification",
  "Verified",
  "Awaiting approval",
  "Approved",
  "Rejected",
  "Archived",
];

const documentControls = [
  "Verify document ownership and authenticity where required.",
  "Restrict confidential documents to authorised personnel.",
  "Protect personal, corporate and financial information.",
  "Maintain appropriate document review and approval records.",
  "Apply secure retention and archival procedures.",
  "Record authorised document access and administrative changes.",
  "Preserve existing client documents and storage arrangements.",
];

const futureCapabilities = [
  {
    title: "Secure Document Upload",
    description:
      "Introduce controlled document submission through verified storage services.",
    icon: Upload,
  },
  {
    title: "Authorised Downloads",
    description:
      "Provide secure document access according to verified permissions.",
    icon: Download,
  },
  {
    title: "Document Search",
    description:
      "Locate authorised documents using appropriate references and filters.",
    icon: Search,
  },
  {
    title: "Document Archiving",
    description:
      "Preserve historical documents under appropriate retention procedures.",
    icon: Archive,
  },
  {
    title: "Document Review",
    description:
      "Organise authorised document examination and verification decisions.",
    icon: FileSearch,
  },
  {
    title: "Document Organisation",
    description:
      "Structure client files by appropriate categories and access permissions.",
    icon: Files,
  },
];

export default function ClientDocumentsPage() {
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
            CLIENT MANAGEMENT / DOCUMENTS & VERIFICATION
          </div>

          <h1>Client Documents</h1>

          <p>
            A central document administration workspace
            designed to organise client documentation,
            identity records, corporate files, service
            agreements, project documents, verification
            procedures and secure document management
            across VANTAGE X GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Document administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Confidential client document protection</strong>

            <p>
              Client documents may contain sensitive
              personal, identity, corporate and financial
              information. This page currently provides
              a management structure only. It does not
              upload, download, retrieve, modify or delete
              existing documents or storage records.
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
                Planned capabilities for organising
                and administering client documents.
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
                client document organisation.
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
            {futureCapabilities.map((capability) => {
              const Icon = capability.icon;

              return (
                <article
                  className="management-card"
                  key={capability.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{capability.title}</h3>

                  <p>{capability.description}</p>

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
                DOCUMENT GOVERNANCE
              </span>

              <h2>Security and administration standards</h2>

              <p>
                Recommended safeguards for responsible
                client document management.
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

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live client document storage connected</h2>

          <p>
            This workspace is not currently connected
            to a client document repository or file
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
          <span>VANTAGE X GROUP LTD — Estates &amp; Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </footer>
      </div>
    </main>
  );
}
                                  
