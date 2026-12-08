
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
  Archive,
  Building2,
  BriefcaseBusiness,
  FileSearch,
  Eye,
  FileLock,
} from "lucide-react";

const documentAreas = [
  {
    title: "Partnership Agreements",
    description:
      "Organise signed agreements, memoranda of understanding and approved partnership contracts.",
    icon: FileCheck,
  },
  {
    title: "Legal Documentation",
    description:
      "Structure legal records and supporting documents associated with partnership relationships.",
    icon: ShieldCheck,
  },
  {
    title: "Partner Identification",
    description:
      "Organise authorised identity and organisation verification documents.",
    icon: Users,
  },
  {
    title: "Project Documentation",
    description:
      "Maintain a proposed document structure for partnership project records.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Financial Documents",
    description:
      "Organise approved invoices, receipts, statements and supporting financial records.",
    icon: Files,
  },
  {
    title: "Certificates and Licences",
    description:
      "Structure business certificates, licences and other relevant compliance documents.",
    icon: FileText,
  },
  {
    title: "Document Review",
    description:
      "Support a proposed review and approval process for submitted documents.",
    icon: ClipboardCheck,
  },
  {
    title: "Document Archive",
    description:
      "Organise retained partnership documents according to authorised retention policies.",
    icon: Archive,
  },
];

const documentCategories = [
  {
    title: "Corporate Documents",
    description:
      "Company profiles, registration records and authorised corporate information.",
  },
  {
    title: "Agreement Documents",
    description:
      "Partnership contracts, memoranda and related legal instruments.",
  },
  {
    title: "Identity and Verification",
    description:
      "Authorised identification and partner verification records.",
  },
  {
    title: "Project Documents",
    description:
      "Project proposals, plans, reports and approved supporting materials.",
  },
  {
    title: "Financial Documents",
    description:
      "Invoices, receipts, payment evidence and financial reports.",
  },
  {
    title: "Compliance Documents",
    description:
      "Relevant certificates, licences and regulatory documentation.",
  },
  {
    title: "Correspondence",
    description:
      "Official letters, notices and approved partnership communications.",
  },
  {
    title: "Other Supporting Records",
    description:
      "Additional documents associated with authorised partnership activities.",
  },
];

const documentStatuses = [
  {
    title: "Submitted",
    description: "A document has been received for administrative processing.",
  },
  {
    title: "Under Review",
    description: "An authorised officer is reviewing the document.",
  },
  {
    title: "Verification Required",
    description: "Additional verification or supporting information is needed.",
  },
  {
    title: "Approved",
    description: "The document has passed the required review process.",
  },
  {
    title: "Rejected",
    description: "The document did not satisfy the applicable requirements.",
  },
  {
    title: "Expired",
    description: "The document has passed its recorded validity date.",
  },
  {
    title: "Archived",
    description: "The document has been retained under the applicable policy.",
  },
];

const proposedDocumentFields = [
  "Unique document reference",
  "Document title",
  "Document category",
  "Associated partner reference",
  "Associated agreement reference",
  "Associated project reference",
  "Document description",
  "File storage reference",
  "Original filename",
  "File type and size",
  "Submission date",
  "Expiry or review date",
  "Submitted by",
  "Reviewing officer",
  "Verification status",
  "Approval reference",
  "Access classification",
  "Version history",
  "Retention and archive status",
];

const documentCapabilities = [
  {
    title: "Secure Document Upload",
    description:
      "Provide an authorised method for submitting partnership documents.",
    icon: Upload,
  },
  {
    title: "Controlled Downloads",
    description:
      "Allow approved users to access documents according to their permissions.",
    icon: Download,
  },
  {
    title: "Document Search",
    description:
      "Locate records through document references, categories and associated partners.",
    icon: Search,
  },
  {
    title: "Document Verification",
    description:
      "Organise document review, validation and approval procedures.",
    icon: FileSearch,
  },
  {
    title: "Version Management",
    description:
      "Maintain a traceable history of document revisions and replacements.",
    icon: History,
  },
  {
    title: "Confidential Storage",
    description:
      "Protect sensitive business and legal documents through controlled access.",
    icon: FileLock,
  },
];

const documentStandards = [
  "Accept documents only through authorised submission channels.",
  "Associate every document with the correct partner or agreement.",
  "Restrict confidential records to authorised personnel.",
  "Verify documents before assigning approved status.",
  "Preserve document versions and relevant review history.",
  "Monitor expiry dates where document validity applies.",
  "Maintain appropriate document retention policies.",
  "Protect documents during storage and transfer.",
  "Record authorised access and administrative actions.",
  "Apply applicable legal and regulatory requirements.",
];

export default function PartnershipDocumentsPage() {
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
            PARTNERSHIP MANAGEMENT / DOCUMENTS
          </div>

          <h1>Partnership Documents</h1>

          <p>
            A central document administration workspace
            designed to organise partnership agreements,
            corporate records, legal documentation,
            project files, financial documents,
            certificates, verification records and
            confidential business information across
            VANTAGE X GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Document services — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Document security and accountability</strong>

            <p>
              Partnership documents may contain confidential
              legal, financial and corporate information.
              Access must be controlled, documents must be
              reviewed appropriately and important changes
              must be traceable. Uploading, downloading and
              document storage are not yet connected.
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
                Proposed departments for managing
                partnership-related records.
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
                DOCUMENT CLASSIFICATION
              </span>

              <h2>Partnership document categories</h2>

              <p>
                A proposed classification structure for
                different document types.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {documentCategories.map((category, index) => (
              <div
                className="information-row"
                key={category.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FolderOpen size={17} />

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
                DOCUMENT LIFECYCLE
              </span>

              <h2>Proposed document statuses</h2>

              <p>
                A structured process for document submission,
                verification, approval and retention.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {documentStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileCheck size={17} />

                <div>
                  <strong>{status.title}</strong>
                  <p>{status.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DOCUMENT RECORD STRUCTURE
              </span>

              <h2>Proposed document information fields</h2>

              <p>
                Information fields to consider when
                implementing the document management system.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedDocumentFields.map((field, index) => (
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
                DOCUMENT MANAGEMENT CAPABILITIES
              </span>

              <h2>Planned document capabilities</h2>

              <p>
                Future tools for secure document
                administration and retrieval.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {documentCapabilities.map((capability) => {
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

              <h2>Document protection standards</h2>

              <p>
                Principles for responsible document
                management and confidential information.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {documentStandards.map((standard) => (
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

          <h2>No live document storage connected</h2>

          <p>
            This workspace does not currently upload,
            store, retrieve or delete partnership documents.
            No document database or storage bucket has
            been connected. Secure storage, file validation,
            access permissions, backup procedures and
            audit logging must be implemented before
            operational document management begins.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified document storage integration.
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
