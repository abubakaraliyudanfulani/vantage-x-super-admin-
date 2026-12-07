
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Archive,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FileArchive,
  FileCheck,
  FileSignature,
  FileText,
  FolderLock,
  HardDrive,
  ShieldCheck,
} from "lucide-react";

const documentAreas = [
  {
    title: "Central Document Library",
    description:
      "Prepare a unified records directory for authorised company documents and administrative files.",
    icon: BookOpen,
  },
  {
    title: "Investor Documents",
    description:
      "Organise investor applications, supporting documents, investment proposals and related records.",
    icon: FileText,
  },
  {
    title: "Client Documents",
    description:
      "Prepare secure records for client profiles, property enquiries, verification and service activities.",
    icon: ClipboardList,
  },
  {
    title: "Partnership Agreements",
    description:
      "Organise partnership proposals, agreements, contracts and collaboration documentation.",
    icon: FileSignature,
  },
  {
    title: "Financial Documents",
    description:
      "Manage the planned organisation of invoices, receipts, financial statements and payment records.",
    icon: FileArchive,
  },
  {
    title: "Document Verification",
    description:
      "Prepare document review, verification status and authorised approval workflows.",
    icon: BadgeCheck,
  },
  {
    title: "Company Publications",
    description:
      "Organise company profiles, corporate publications, policies and official reports.",
    icon: FileCheck,
  },
  {
    title: "Secure Document Storage",
    description:
      "Plan protected document access, controlled storage and authorised file retrieval.",
    icon: FolderLock,
  },
  {
    title: "Document History",
    description:
      "Maintain a planned record of document changes, reviews, versions and administrative actions.",
    icon: HardDrive,
  },
  {
    title: "Archives & Records Retention",
    description:
      "Organise archived records, retention policies and authorised records retrieval.",
    icon: Archive,
  },
];

const recordsPrinciples = [
  "Confidential documents must only be accessible to authorised users.",
  "Document access and important changes should be traceable.",
  "Verification status must reflect actual review outcomes.",
  "Sensitive files must not be exposed through public storage links.",
  "Archiving and deletion must follow approved retention policies.",
  "Document history should preserve accountability and record integrity.",
];

export default function DocumentManagementPage() {
  return (
    <main className="workspace-page">
      <header className="workspace-topbar">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          <span>Back to Executive Dashboard</span>
        </Link>

        <div className="workspace-brand">
          <span className="workspace-brand-mark">VX</span>
          <span>
            VANTAGE X
            <small>SUPER ADMINISTRATION</small>
          </span>
        </div>
      </header>

      <section className="workspace-hero">
        <div className="workspace-eyebrow">
          DOCUMENTS & RECORDS MANAGEMENT
        </div>

        <h1>Enterprise Document & Records Administration</h1>

        <p>
          A central records administration environment designed to organise
          corporate publications, investor documents, client records,
          partnership agreements, financial documentation, verification,
          secure storage, document history and archives across VANTAGE X
          GROUP LTD.
        </p>

        <div className="workspace-hero-tags">
          <span>
            <FileText size={15} />
            Central records
          </span>
          <span>
            <ShieldCheck size={15} />
            Document protection
          </span>
          <span>
            <FolderLock size={15} />
            Controlled access
          </span>
        </div>
      </section>

      <section className="workspace-section">
        <div className="workspace-section-heading">
          <div>
            <span className="workspace-eyebrow">
              DOCUMENT ADMINISTRATION DEPARTMENTS
            </span>
            <h2>Documents & Records Centre</h2>
            <p>
              A structured overview of the records management functions
              planned for centralised administration.
            </p>
          </div>
        </div>

        <div className="workspace-grid">
          {documentAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="workspace-card" key={area.title}>
                <div className="workspace-card-icon">
                  <Icon size={21} />
                </div>

                <div className="workspace-card-content">
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>

                <div className="workspace-card-footer">
                  <span>Workspace prepared</span>
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="workspace-information">
        <div className="workspace-information-icon">
          <ShieldCheck size={25} />
        </div>

        <div>
          <span className="workspace-eyebrow">
            DOCUMENT SECURITY & RECORDS GOVERNANCE
          </span>

          <h2>Confidentiality, Integrity & Records Accountability</h2>

          <p>
            This initial workspace establishes the document administration
            structure. It does not currently upload, delete, verify or modify
            files in your existing systems. Future document integrations will
            use authorised access, secure storage, appropriate retention
            policies and traceable administrative operations.
          </p>

          <ul>
            {recordsPrinciples.map((principle) => (
              <li key={principle}>
                <CheckCircle2 size={16} />
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="workspace-footer">
        <span>VANTAGE X GROUP LTD — Estates & Co.</span>
        <span>Building Value. Creating Opportunities.</span>
      </footer>
    </main>
  );
}
