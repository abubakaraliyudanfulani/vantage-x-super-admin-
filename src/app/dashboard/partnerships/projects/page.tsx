
import Link from "next/link";
import {
  ArrowLeft,
  FolderKanban,
  Building2,
  Handshake,
  BriefcaseBusiness,
  Target,
  CalendarDays,
  ClipboardList,
  CheckCircle2,
  Clock3,
  FileText,
  Users,
  ChartNoAxesCombined,
  MapPin,
  ShieldCheck,
  History,
  Database,
  Network,
  AlertCircle,
  Flag,
} from "lucide-react";

const projectCategories = [
  {
    title: "Real Estate Development",
    description:
      "Collaborative property development, land acquisition and real estate initiatives.",
    icon: Building2,
  },
  {
    title: "Business Development",
    description:
      "Joint business expansion, commercial initiatives and strategic growth projects.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Investment Projects",
    description:
      "Approved collaborative investment initiatives with documented responsibilities.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Infrastructure Development",
    description:
      "Development initiatives involving infrastructure, facilities and related projects.",
    icon: Network,
  },
  {
    title: "Corporate Collaboration",
    description:
      "Joint programmes and operational projects involving corporate partners.",
    icon: Handshake,
  },
  {
    title: "Institutional Initiatives",
    description:
      "Collaborative programmes involving institutions and recognised organisations.",
    icon: Users,
  },
];

const projectStages = [
  "Project proposal received",
  "Initial assessment",
  "Partner and resource evaluation",
  "Feasibility and due diligence",
  "Project approval",
  "Agreement and responsibility confirmation",
  "Project planning",
  "Active implementation",
  "Progress monitoring",
  "Project completion and evaluation",
  "Closure and records archiving",
];

const projectStatuses = [
  {
    title: "Proposed",
    description: "A project concept has been submitted for consideration.",
  },
  {
    title: "Under Assessment",
    description: "The proposal is undergoing feasibility and suitability review.",
  },
  {
    title: "Approved",
    description: "The project has received the required authorisation.",
  },
  {
    title: "Planning",
    description: "Project scope, resources and responsibilities are being organised.",
  },
  {
    title: "Ongoing",
    description: "Approved project activities are actively being implemented.",
  },
  {
    title: "On Hold",
    description: "Project activities have been temporarily paused.",
  },
  {
    title: "Completed",
    description: "The defined project activities have been completed and reviewed.",
  },
  {
    title: "Cancelled",
    description: "The project has been formally discontinued.",
  },
  {
    title: "Archived",
    description: "The closed project record is retained under applicable policies.",
  },
];

const proposedProjectFields = [
  "Unique project reference",
  "Project title",
  "Project category",
  "Project description",
  "Associated partner references",
  "Project objectives",
  "Project scope and deliverables",
  "Project location",
  "Project manager",
  "Partner responsibilities",
  "Proposed start date",
  "Target completion date",
  "Approved budget reference, where applicable",
  "Milestones and progress indicators",
  "Project status",
  "Risk and issue records",
  "Supporting document references",
  "Completion and evaluation report",
];

const projectControls = [
  {
    title: "Project Planning",
    description: "Organise project scope, deliverables and implementation plans.",
    icon: ClipboardList,
  },
  {
    title: "Partner Coordination",
    description: "Associate participating partners with their approved responsibilities.",
    icon: Users,
  },
  {
    title: "Milestone Monitoring",
    description: "Structure project milestones and progress review procedures.",
    icon: Flag,
  },
  {
    title: "Project Documentation",
    description: "Organise plans, reports, approvals and supporting records.",
    icon: FileText,
  },
  {
    title: "Risk Monitoring",
    description: "Document potential project risks, issues and mitigation responsibilities.",
    icon: AlertCircle,
  },
  {
    title: "Project History",
    description: "Maintain traceable project updates and administrative decisions.",
    icon: History,
  },
];

const projectGovernance = [
  "Every project should have a unique reference and approved scope.",
  "Participating partners should be correctly identified.",
  "Responsibilities should be documented and agreed.",
  "Project approval should precede authorised implementation.",
  "Financial commitments should follow appropriate approval procedures.",
  "Progress reports should reflect verified project information.",
  "Material changes should receive appropriate authorisation.",
  "Project completion should include documented evaluation.",
  "Sensitive project information should be protected.",
];

export default function PartnershipProjectsPage() {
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
            PARTNERSHIP MANAGEMENT / PROJECTS
          </div>

          <h1>Partnership Projects</h1>

          <p>
            A central project administration workspace
            designed to organise collaborative development
            initiatives, strategic business projects,
            participating partners, project responsibilities,
            milestones, implementation activities and
            documented outcomes across VANTAGE X GROUP LTD
            — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Partnership project management — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Accountable project administration</strong>

            <p>
              Partnership projects may involve multiple
              organisations, financial commitments and
              operational responsibilities. Project
              approval, partner agreements, progress
              verification and appropriate oversight
              should be established before implementation.
              This workspace does not manage live projects.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PROJECT CLASSIFICATION
              </span>

              <h2>Partnership project categories</h2>

              <p>
                A proposed classification framework for
                collaborative business and development
                initiatives.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {projectCategories.map((category) => {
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
                PROJECT LIFECYCLE
              </span>

              <h2>Project implementation stages</h2>

              <p>
                A proposed lifecycle from project proposal
                through implementation and closure.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {projectStages.map((stage, index) => (
              <div
                className="information-row"
                key={stage}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <CheckCircle2 size={17} />

                <span>{stage}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PROJECT STATUS
              </span>

              <h2>Project status classification</h2>

              <p>
                Proposed status definitions for consistent
                project administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {projectStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FolderKanban size={17} />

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
                PROJECT RECORDS
              </span>

              <h2>Proposed project information structure</h2>

              <p>
                Information fields to consider when
                implementing the verified project
                management system.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedProjectFields.map((field, index) => (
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
                PROJECT ADMINISTRATION
              </span>

              <h2>Management capabilities</h2>

              <p>
                Planned tools for coordinating partnership
                project activities.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {projectControls.map((control) => {
              const Icon = control.icon;

              return (
                <article
                  className="management-card"
                  key={control.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{control.title}</h3>

                  <p>{control.description}</p>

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
                PROJECT GOVERNANCE
              </span>

              <h2>Project management standards</h2>

              <p>
                Principles for responsible partnership
                project planning and oversight.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {projectGovernance.map((standard) => (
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

          <h2>No live partnership projects connected</h2>

          <p>
            This workspace currently presents the proposed
            project management structure. It does not
            create projects, assign partners, update
            milestones, approve budgets or record actual
            project progress. Verified database integration,
            access controls and audit logging are required
            before operational use.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified project management integration.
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
