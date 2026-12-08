
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  UserRound,
  Search,
  Building2,
  Mail,
  Phone,
  ShieldCheck,
  FileText,
  History,
  LockKeyhole,
  Database,
  Clock3,
  CheckCircle2,
  UserCheck,
  Contact,
  BriefcaseBusiness,
  ClipboardList,
} from "lucide-react";

const directoryAreas = [
  {
    title: "Individual Client Profiles",
    description:
      "Organise authorised records and profile information for individual clients.",
    icon: UserRound,
  },
  {
    title: "Corporate Client Profiles",
    description:
      "Structure company and institutional client information and relationships.",
    icon: Building2,
  },
  {
    title: "Client Contact Directory",
    description:
      "Organise authorised client contact details and communication references.",
    icon: Contact,
  },
  {
    title: "Client Classification",
    description:
      "Group client records according to approved service and relationship categories.",
    icon: ClipboardList,
  },
  {
    title: "Client Account Status",
    description:
      "Provide a structured overview of proposed client account statuses.",
    icon: UserCheck,
  },
  {
    title: "Client Relationship History",
    description:
      "Organise historical interactions and relevant administrative records.",
    icon: History,
  },
];

const clientProfileFields = [
  "Client reference number",
  "Individual or organisation name",
  "Client category",
  "Registered contact information",
  "Account registration date",
  "Account status",
  "Assigned relationship administrator",
  "Associated services or projects",
  "Relevant document references",
];

const clientCategories = [
  "Individual clients",
  "Corporate organisations",
  "Property buyers",
  "Property sellers",
  "Real estate development clients",
  "Investment-related service clients",
  "Business development clients",
  "Corporate service clients",
];

const directoryControls = [
  "Restrict access to authorised client information.",
  "Protect personal and corporate contact information.",
  "Preserve existing client profiles and account references.",
  "Verify profile changes before applying sensitive updates.",
  "Maintain appropriate administrative activity records.",
  "Apply relevant data retention and privacy requirements.",
];

const accountStatuses = [
  "Application pending",
  "Under verification",
  "Active",
  "Inactive",
  "Suspended",
  "Archived",
];

export default function ClientDirectoryPage() {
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
            CLIENT MANAGEMENT / CLIENT DIRECTORY
          </div>

          <h1>Client Directory</h1>

          <p>
            A central administrative directory designed
            to organise individual and corporate client
            profiles, contact information, account
            classifications, service relationships and
            relevant administrative records across
            VANTAGE X GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Client directory — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>
              Confidential client information protection
            </strong>

            <p>
              This page currently provides a proposed
              directory administration structure. It does
              not retrieve, create, edit, export or delete
              real client profiles. Existing client
              records and account arrangements must
              remain preserved during future integration.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DIRECTORY ADMINISTRATION
              </span>

              <h2>Client directory management areas</h2>

              <p>
                Planned capabilities for organising
                and administering client profiles.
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
                CLIENT CLASSIFICATION
              </span>

              <h2>Proposed directory categories</h2>

              <p>
                Illustrative classifications for
                organising different client relationships.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {clientCategories.map((category, index) => (
              <div
                className="information-row"
                key={category}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Users size={17} />

                <span>{category}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CLIENT PROFILE STRUCTURE
              </span>

              <h2>Proposed client information fields</h2>

              <p>
                Illustrative profile fields to be mapped
                against the verified client database
                before implementation.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {clientProfileFields.map((field, index) => (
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
                ACCOUNT ADMINISTRATION
              </span>

              <h2>Proposed client account statuses</h2>

              <p>
                Illustrative account classifications
                for future directory administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {accountStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <CheckCircle2 size={17} />

                <span>{status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DIRECTORY TOOLS
              </span>

              <h2>Planned directory capabilities</h2>

              <p>
                Proposed tools that may be introduced
                after database and permission verification.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <Search size={22} />
              </div>

              <h3>Client Search</h3>

              <p>
                Locate authorised client records using
                appropriate references and filters.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Building2 size={22} />
              </div>

              <h3>Organisation Management</h3>

              <p>
                Organise corporate profiles and
                institutional client relationships.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Mail size={22} />
              </div>

              <h3>Contact Management</h3>

              <p>
                Maintain appropriately protected
                contact references and communication details.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Phone size={22} />
              </div>

              <h3>Contact Verification</h3>

              <p>
                Introduce authorised procedures for
                verifying client contact information.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <BriefcaseBusiness size={22} />
              </div>

              <h3>Service Relationships</h3>

              <p>
                Organise client relationships with
                relevant company services and projects.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <LockKeyhole size={22} />
              </div>

              <h3>Restricted Profile Access</h3>

              <p>
                Protect confidential profile information
                through verified access permissions.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DIRECTORY GOVERNANCE
              </span>

              <h2>Client information protection standards</h2>

              <p>
                Recommended safeguards for responsible
                client directory administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {directoryControls.map((control) => (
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

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live client directory connected</h2>

          <p>
            No client profiles or contact records are
            currently being retrieved or modified through
            this workspace. Future integration will
            require verified database fields, existing
            account permissions and appropriate privacy
            protections.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified client directory integration.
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
