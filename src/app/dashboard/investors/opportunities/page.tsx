
import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  FileText,
  ShieldCheck,
  ClipboardCheck,
  Eye,
  Globe,
  Clock3,
  Database,
  Target,
  Handshake,
} from "lucide-react";

const opportunityAreas = [
  {
    title: "Opportunity Listings",
    description:
      "Organise investment opportunities prepared for presentation to prospective investors.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Opportunity Categories",
    description:
      "Structure opportunities by approved business and investment categories.",
    icon: Target,
  },
  {
    title: "Investment Information",
    description:
      "Maintain clear descriptions, supporting information and relevant disclosures.",
    icon: FileText,
  },
  {
    title: "Publication Approval",
    description:
      "Establish a controlled review and approval process before public release.",
    icon: ClipboardCheck,
  },
  {
    title: "Opportunity Visibility",
    description:
      "Review whether approved opportunities are intended for public or restricted audiences.",
    icon: Eye,
  },
  {
    title: "Opportunity Reporting",
    description:
      "Prepare reports based on verified opportunity and engagement records.",
    icon: ChartNoAxesCombined,
  },
];

const opportunityStatuses = [
  "Draft",
  "Under review",
  "Approved",
  "Published",
  "Temporarily unavailable",
  "Closed",
  "Archived",
];

const reviewRequirements = [
  "Verify the accuracy of the opportunity description.",
  "Review supporting project and business information.",
  "Confirm applicable financial information and disclosures.",
  "Obtain appropriate approval before publication.",
  "Clearly communicate material risks and conditions.",
  "Maintain a history of publication and status changes.",
];

export default function InvestmentOpportunitiesPage() {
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
            INVESTOR MANAGEMENT / INVESTMENT DEVELOPMENT
          </div>

          <h1>Investment Opportunities</h1>

          <p>
            A central administration workspace for organising,
            reviewing and overseeing investment opportunities
            associated with VANTAGE X GROUP LTD, including
            opportunity information, publication approval,
            investor visibility and reporting.
          </p>

          <div className="workspace-status">
            <span />
            Opportunity management — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Responsible investment information</strong>
            <p>
              This page currently provides an administrative
              framework only. It does not create, publish or
              advertise investment opportunities. No returns,
              financial commitments or investment performance
              are being represented as verified information.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                OPPORTUNITY ADMINISTRATION
              </span>

              <h2>Management areas</h2>

              <p>
                The principal functions planned for investment
                opportunity administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {opportunityAreas.map((area) => {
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
                OPPORTUNITY LIFECYCLE
              </span>

              <h2>Proposed publication statuses</h2>

              <p>
                A proposed lifecycle for managing opportunity
                information before and after publication.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {opportunityStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PUBLICATION GOVERNANCE
              </span>

              <h2>Opportunity review requirements</h2>

              <p>
                Recommended controls for accurate and
                responsible investment information.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {reviewRequirements.map((requirement) => (
              <div
                className="information-row"
                key={requirement}
              >
                <ShieldCheck size={17} />
                <span>{requirement}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                BUSINESS OPPORTUNITY ECOSYSTEM
              </span>

              <h2>Opportunity relationships</h2>

              <p>
                Future administration may connect approved
                opportunities with their relevant business
                and project records.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <Building2 size={22} />
              </div>

              <h3>Project Relationships</h3>

              <p>
                Associate opportunities with verified
                company projects and development records.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Handshake size={22} />
              </div>

              <h3>Investor Engagement</h3>

              <p>
                Organise authorised investor enquiries and
                expressions of interest.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Globe size={22} />
              </div>

              <h3>Publication Channels</h3>

              <p>
                Coordinate approved opportunity information
                across authorised VANTAGE X platforms.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>Opportunity records are awaiting connection</h2>

          <p>
            Live functionality will require verification of
            the existing investment and project data structures,
            publication permissions and approval procedures.
            This workspace does not modify existing systems.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>No live investment opportunities are being displayed.</span>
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
