
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  FolderKanban,
  ClipboardList,
  ChartNoAxesCombined,
  FileText,
  ShieldCheck,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Database,
  Image,
  Users,
} from "lucide-react";

const projectAreas = [
  {
    title: "Project Directory",
    description:
      "Organise investment-related projects and their administrative records.",
    icon: FolderKanban,
  },
  {
    title: "Project Information",
    description:
      "Review project descriptions, objectives, locations and approved details.",
    icon: FileText,
  },
  {
    title: "Project Progress",
    description:
      "Monitor verified milestones and reported development progress.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Project Documentation",
    description:
      "Organise project documents, approvals and supporting records.",
    icon: ClipboardList,
  },
  {
    title: "Project Locations",
    description:
      "Maintain project location information where verified and available.",
    icon: MapPin,
  },
  {
    title: "Project Media",
    description:
      "Organise approved photographs, drawings and project presentation materials.",
    icon: Image,
  },
];

const projectStages = [
  "Proposed",
  "Under assessment",
  "Planning",
  "Approved",
  "In development",
  "Completed",
  "On hold",
  "Archived",
];

const projectControls = [
  "Verify project information before publication.",
  "Maintain authorised project ownership and responsibility records.",
  "Document important project milestones.",
  "Keep project budgets and financial information access-controlled.",
  "Record approvals and material status changes.",
  "Preserve historical project documentation.",
];

export default function InvestmentProjectsPage() {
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
            INVESTOR MANAGEMENT / PROJECT OVERSIGHT
          </div>

          <h1>Investment Projects</h1>

          <p>
            A central administrative workspace for overseeing
            investment-related projects, project documentation,
            development milestones, project reporting and
            approved information presented across the
            VANTAGE X ecosystem.
          </p>

          <div className="workspace-status">
            <span />
            Project administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Verified project information</strong>
            <p>
              This workspace currently provides a management
              structure only. It does not create or modify
              actual projects, confirm construction progress,
              publish project claims or change financial records.
              Existing project data and permissions must be preserved.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PROJECT ADMINISTRATION
              </span>

              <h2>Project management areas</h2>

              <p>
                The principal capabilities planned for
                investment project oversight.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {projectAreas.map((area) => {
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
                PROJECT LIFECYCLE
              </span>

              <h2>Proposed project stages</h2>

              <p>
                An illustrative project lifecycle for
                administrative planning.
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
                <span>{stage}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PROJECT GOVERNANCE
              </span>

              <h2>Project oversight controls</h2>

              <p>
                Recommended standards for accurate and
                accountable project administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {projectControls.map((control) => (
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
                PROJECT RELATIONSHIPS
              </span>

              <h2>Connected project information</h2>

              <p>
                Future project administration can coordinate
                related records across the investment ecosystem.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <Users size={22} />
              </div>

              <h3>Investor Relationships</h3>

              <p>
                Review authorised relationships between
                investors and relevant opportunities.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <CalendarDays size={22} />
              </div>

              <h3>Milestone Monitoring</h3>

              <p>
                Maintain documented project schedules,
                milestones and progress reports.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Building2 size={22} />
              </div>

              <h3>Development Oversight</h3>

              <p>
                Organise verified project development
                information and supporting records.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>Project records are awaiting connection</h2>

          <p>
            Before connecting live project information,
            we will verify the existing project database,
            its ownership relationships and authorised
            administrative permissions. No new project
            database is being created here.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Live project records are not connected yet.</span>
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
