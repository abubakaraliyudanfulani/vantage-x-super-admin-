
import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  FolderKanban,
  ClipboardList,
  ChartNoAxesCombined,
  CalendarDays,
  FileText,
  Users,
  ShieldCheck,
  CheckCircle2,
  Clock3,
  Database,
  History,
  Target,
  Handshake,
  MapPin,
  CircleDollarSign,
  AlertCircle,
} from "lucide-react";

const projectAreas = [
  {
    title: "Client Project Register",
    description:
      "Organise a central register of projects associated with authorised client relationships.",
    icon: FolderKanban,
  },
  {
    title: "Project Assignment",
    description:
      "Structure the assignment of projects to the appropriate client accounts and administrators.",
    icon: Users,
  },
  {
    title: "Project Planning",
    description:
      "Organise project objectives, scope, proposed activities and delivery requirements.",
    icon: ClipboardList,
  },
  {
    title: "Project Progress",
    description:
      "Provide a framework for monitoring verified project milestones and progress.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Project Documentation",
    description:
      "Organise relevant project agreements, reports and supporting documents.",
    icon: FileText,
  },
  {
    title: "Project History",
    description:
      "Maintain traceable records of authorised project changes and decisions.",
    icon: History,
  },
];

const projectCategories = [
  "Real estate development projects",
  "Residential property engagements",
  "Commercial property engagements",
  "Land acquisition and development",
  "Property purchase and sales engagements",
  "Business development projects",
  "Corporate service engagements",
  "Strategic partnership projects",
];

const projectStages = [
  "Project proposed",
  "Awaiting assessment",
  "Under review",
  "Approved for engagement",
  "Planning and preparation",
  "In progress",
  "Completed",
  "Suspended or cancelled",
  "Archived",
];

const projectControls = [
  "Confirm the authorised client relationship before project assignment.",
  "Document project objectives and approved scope.",
  "Maintain accurate and verified project progress records.",
  "Record important milestones and authorised changes.",
  "Protect confidential client and project information.",
  "Apply appropriate approval procedures to project commitments.",
];

const proposedProjectFields = [
  "Project reference",
  "Project title",
  "Associated client",
  "Project category",
  "Project location",
  "Project description",
  "Assigned project administrator",
  "Approved project status",
  "Milestones and progress records",
  "Relevant document references",
];

export default function ClientProjectsPage() {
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
            CLIENT MANAGEMENT / PROJECTS
          </div>

          <h1>Client Projects Management</h1>

          <p>
            A dedicated administrative workspace for
            organising client-related projects, service
            engagements, project assignments, planning,
            milestones, documentation and operational
            progress across VANTAGE X GROUP LTD —
            Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Client project management — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>
              Project governance and client accountability
            </strong>

            <p>
              This page currently presents a proposed
              project administration structure. It does
              not create projects, assign clients, update
              project progress or authorise financial
              commitments. Existing project records and
              client relationships must be preserved
              during future integration.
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
                Planned capabilities for administering
                projects associated with client accounts.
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
                PROJECT CLASSIFICATION
              </span>

              <h2>Proposed project categories</h2>

              <p>
                Illustrative classifications reflecting
                the different services and business
                engagements of VANTAGE X GROUP LTD.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {projectCategories.map((category, index) => (
              <div
                className="information-row"
                key={category}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <BriefcaseBusiness size={17} />

                <span>{category}</span>
              </div>
            ))}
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
                An illustrative framework for project
                assessment, approval, execution and closure.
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
                PROJECT INFORMATION
              </span>

              <h2>Proposed project record structure</h2>

              <p>
                Illustrative information fields to be
                mapped against verified project records
                before implementation.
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
                PROJECT GOVERNANCE
              </span>

              <h2>Project administration standards</h2>

              <p>
                Recommended safeguards for accountable
                client project management.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {projectControls.map((control) => (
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

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE PROJECT TOOLS
              </span>

              <h2>Planned project capabilities</h2>

              <p>
                Proposed tools that may be introduced
                after the required systems and permissions
                have been verified.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <Building2 size={22} />
              </div>

              <h3>Project Portfolio</h3>

              <p>
                Organise authorised project portfolios
                and associated client engagements.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <MapPin size={22} />
              </div>

              <h3>Project Locations</h3>

              <p>
                Maintain relevant location references
                for authorised project records.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <CalendarDays size={22} />
              </div>

              <h3>Milestone Scheduling</h3>

              <p>
                Organise approved project milestones,
                target dates and review schedules.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Target size={22} />
              </div>

              <h3>Project Objectives</h3>

              <p>
                Structure project goals, deliverables
                and approved performance requirements.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <CircleDollarSign size={22} />
              </div>

              <h3>Project Financial References</h3>

              <p>
                Organise authorised financial references
                without assuming verified budgets or
                transaction records.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Handshake size={22} />
              </div>

              <h3>Client Relationships</h3>

              <p>
                Connect approved project records with
                their relevant client relationships.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                OPERATIONAL OVERSIGHT
              </span>

              <h2>Project monitoring principles</h2>

              <p>
                Recommended principles for responsible
                project monitoring and administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <History size={22} />
              </div>

              <h3>Progress History</h3>

              <p>
                Preserve traceable records of verified
                project progress and changes.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <AlertCircle size={22} />
              </div>

              <h3>Project Issues</h3>

              <p>
                Structure the reporting and authorised
                review of project risks and issues.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <ShieldCheck size={22} />
              </div>

              <h3>Approval Controls</h3>

              <p>
                Apply appropriate approval requirements
                to sensitive project changes.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Database size={22} />
              </div>

              <h3>Record Preservation</h3>

              <p>
                Protect existing project information
                and associated client records.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live client projects connected</h2>

          <p>
            This workspace is not currently retrieving
            or modifying project records. No project
            assignments, milestones, budgets or progress
            reports are being changed through this page.
            Future integration will require verified
            database structures and authorised access.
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
                
