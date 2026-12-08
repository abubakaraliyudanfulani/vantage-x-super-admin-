
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Building2,
  Handshake,
  BriefcaseBusiness,
  Globe,
  UserRound,
  Search,
  ShieldCheck,
  FileText,
  Mail,
  Phone,
  MapPin,
  Tags,
  ClipboardList,
  History,
  CheckCircle2,
  Clock3,
  Database,
  Network,
  Target,
} from "lucide-react";

const directoryCategories = [
  {
    title: "Corporate Organisations",
    description:
      "Registered companies and established business organisations with partnership relationships.",
    icon: Building2,
  },
  {
    title: "Strategic Business Partners",
    description:
      "Organisations and individuals involved in long-term strategic collaboration.",
    icon: Handshake,
  },
  {
    title: "Individual Partners",
    description:
      "Verified individuals participating in approved professional or commercial partnerships.",
    icon: UserRound,
  },
  {
    title: "Institutional Partners",
    description:
      "Institutions, professional bodies and other recognised organisations.",
    icon: Globe,
  },
  {
    title: "Development Partners",
    description:
      "Property developers, construction organisations and development collaborators.",
    icon: Network,
  },
  {
    title: "Investment Partners",
    description:
      "Approved business relationships involving investment-related collaboration.",
    icon: BriefcaseBusiness,
  },
];

const partnerStatuses = [
  {
    title: "Prospective",
    description:
      "A potential partner whose relationship is still being evaluated.",
  },
  {
    title: "Under Verification",
    description:
      "Partner identity or organisational information is undergoing review.",
  },
  {
    title: "Pending Approval",
    description:
      "The relationship requires an authorised administrative decision.",
  },
  {
    title: "Active",
    description:
      "A partner with an approved and recognised active relationship.",
  },
  {
    title: "Under Review",
    description:
      "An existing relationship is undergoing a scheduled or requested review.",
  },
  {
    title: "Suspended",
    description:
      "A relationship temporarily restricted following an authorised decision.",
  },
  {
    title: "Inactive",
    description:
      "A relationship that is no longer operational but may require record retention.",
  },
  {
    title: "Archived",
    description:
      "A closed relationship retained under applicable records policies.",
  },
];

const proposedProfileFields = [
  "Unique partner reference",
  "Partner full name or organisation name",
  "Registered business name, where applicable",
  "Partner category",
  "Business sector or professional area",
  "Official email address",
  "Telephone contact information",
  "Business or registered address",
  "Country and operating location",
  "Registration or verification references",
  "Partnership application reference",
  "Agreement reference",
  "Relationship status",
  "Assigned relationship manager",
  "Date of onboarding",
  "Last review date",
  "Supporting documentation references",
  "Internal administrative notes",
];

const relationshipTools = [
  {
    title: "Partner Identification",
    description:
      "Organise partner identity and verified organisation information.",
    icon: UserRound,
  },
  {
    title: "Organisation Classification",
    description:
      "Group partners by business sector, category and relationship type.",
    icon: Tags,
  },
  {
    title: "Relationship History",
    description:
      "Maintain a structured history of important partnership developments.",
    icon: History,
  },
  {
    title: "Agreement References",
    description:
      "Associate partner records with their relevant approved agreements.",
    icon: FileText,
  },
  {
    title: "Communication References",
    description:
      "Organise official contact channels and communication records.",
    icon: Mail,
  },
  {
    title: "Relationship Ownership",
    description:
      "Assign authorised personnel to oversee partner relationships.",
    icon: Users,
  },
];

const directoryStandards = [
  "Maintain one verified directory record for each recognised partner.",
  "Use unique partner references to prevent duplicate records.",
  "Verify organisation information before confirming corporate identity.",
  "Restrict confidential partner information to authorised administrators.",
  "Keep relationship status changes traceable.",
  "Associate agreements and applications with the correct partner.",
  "Review outdated contact information periodically.",
  "Retain closed relationship records according to approved policies.",
];

export default function PartnerDirectoryPage() {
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
            PARTNERSHIP MANAGEMENT / PARTNER DIRECTORY
          </div>

          <h1>Partner Directory</h1>

          <p>
            A central partner relationship directory
            designed to organise corporate organisations,
            strategic partners, institutions, individual
            collaborators, development partners and
            investment-related relationships across
            VANTAGE X GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Partner directory — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Trusted partner information management</strong>

            <p>
              Partner records may contain confidential
              business and personal contact information.
              Access should be restricted according to
              verified roles and permissions. This
              workspace currently defines the proposed
              directory structure and is not connected
              to live partner records.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PARTNER CLASSIFICATION
              </span>

              <h2>Partner categories</h2>

              <p>
                A proposed classification system for
                organising different partnership
                relationships.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {directoryCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  className="management-card"
                  key={category.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Proposed category</span>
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
                RELATIONSHIP STATUS
              </span>

              <h2>Partner account classification</h2>

              <p>
                Proposed relationship statuses for
                consistent partner administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {partnerStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <CheckCircle2 size={17} />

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
                PARTNER PROFILE
              </span>

              <h2>Proposed partner record structure</h2>

              <p>
                Information fields to consider when
                implementing the verified partner
                directory.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedProfileFields.map((field, index) => (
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
                RELATIONSHIP ADMINISTRATION
              </span>

              <h2>Directory management capabilities</h2>

              <p>
                Proposed tools for organising and
                maintaining partner relationships.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {relationshipTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <article
                  className="management-card"
                  key={tool.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{tool.title}</h3>

                  <p>{tool.description}</p>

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
                DIRECTORY GOVERNANCE
              </span>

              <h2>Partner information standards</h2>

              <p>
                Principles for reliable and accountable
                relationship recordkeeping.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {directoryStandards.map((standard) => (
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

          <h2>No live partner directory connected</h2>

          <p>
            This workspace does not currently retrieve,
            create, update, search or delete real partner
            records. Database integration, verified
            partner identity, role-based permissions and
            audit logging must be established before
            operational directory management begins.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified partner directory integration.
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
