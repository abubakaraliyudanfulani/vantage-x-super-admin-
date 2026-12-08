
import Link from "next/link";
import {
  ArrowLeft,
  ChartNoAxesCombined,
  TrendingUp,
  Target,
  Activity,
  Award,
  Handshake,
  Users,
  BriefcaseBusiness,
  ClipboardList,
  FileText,
  ShieldCheck,
  Clock3,
  CheckCircle2,
  History,
  Database,
  BarChart3,
  Gauge,
  Flag,
  Star,
  CalendarDays,
  Network,
} from "lucide-react";

const performanceAreas = [
  {
    title: "Partner Performance Overview",
    description:
      "Organise an overview of partnership performance indicators and relationship progress.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Project Delivery Performance",
    description:
      "Monitor documented progress against approved partnership project milestones.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Contractual Commitments",
    description:
      "Track the fulfilment of documented responsibilities and approved obligations.",
    icon: FileText,
  },
  {
    title: "Partner Engagement",
    description:
      "Organise records of partner participation, communication and collaboration.",
    icon: Users,
  },
  {
    title: "Strategic Objectives",
    description:
      "Assess documented progress against agreed partnership objectives.",
    icon: Target,
  },
  {
    title: "Performance Reviews",
    description:
      "Structure periodic performance assessments and authorised review records.",
    icon: ClipboardList,
  },
  {
    title: "Partnership Impact",
    description:
      "Organise evidence of outcomes and contributions from partnership activities.",
    icon: Activity,
  },
  {
    title: "Recognition and Evaluation",
    description:
      "Provide a framework for documented partner recognition and evaluation.",
    icon: Award,
  },
];

const performanceIndicators = [
  {
    title: "Project Milestone Completion",
    description:
      "Measure documented progress against approved project milestones.",
  },
  {
    title: "Commitment Fulfilment",
    description:
      "Review whether agreed responsibilities have been fulfilled.",
  },
  {
    title: "Delivery Timeliness",
    description:
      "Compare recorded delivery dates with approved schedules.",
  },
  {
    title: "Partner Engagement",
    description:
      "Review participation in relevant partnership activities.",
  },
  {
    title: "Communication Responsiveness",
    description:
      "Assess documented response and follow-up records.",
  },
  {
    title: "Strategic Objective Progress",
    description:
      "Evaluate progress against agreed partnership objectives.",
  },
  {
    title: "Compliance and Documentation",
    description:
      "Review the completeness of required records and compliance evidence.",
  },
  {
    title: "Partnership Outcomes",
    description:
      "Assess documented outcomes against approved partnership expectations.",
  },
];

const proposedReviewStages = [
  {
    title: "Review Scheduled",
    description: "A performance assessment has been planned.",
  },
  {
    title: "Evidence Collection",
    description: "Relevant project and partnership records are being gathered.",
  },
  {
    title: "Under Assessment",
    description: "An authorised reviewer is evaluating available evidence.",
  },
  {
    title: "Review Completed",
    description: "The assessment has been completed and documented.",
  },
  {
    title: "Improvement Required",
    description: "The review identifies areas requiring corrective action.",
  },
  {
    title: "Follow-up Required",
    description: "A subsequent assessment is required.",
  },
  {
    title: "Closed",
    description: "The review has been formally concluded and recorded.",
  },
];

const proposedPerformanceFields = [
  "Unique performance review reference",
  "Partner reference",
  "Partnership agreement reference",
  "Associated project reference",
  "Review period",
  "Assessment date",
  "Performance indicator",
  "Expected performance target",
  "Verified performance result",
  "Evidence and supporting document references",
  "Reviewer identity",
  "Assessment findings",
  "Strengths and achievements",
  "Identified performance gaps",
  "Corrective action recommendations",
  "Follow-up date",
  "Review approval status",
  "Review history",
];

const performanceTools = [
  {
    title: "Performance Scorecards",
    description:
      "Organise approved performance indicators and documented assessment outcomes.",
    icon: Gauge,
  },
  {
    title: "Progress Monitoring",
    description:
      "Review documented progress against approved partnership objectives.",
    icon: TrendingUp,
  },
  {
    title: "Performance Reports",
    description:
      "Structure periodic reports for authorised management review.",
    icon: BarChart3,
  },
  {
    title: "Milestone Tracking",
    description:
      "Associate performance assessments with project milestones and deadlines.",
    icon: Flag,
  },
  {
    title: "Partner Evaluation",
    description:
      "Organise structured assessments of partnership delivery and collaboration.",
    icon: Star,
  },
  {
    title: "Performance History",
    description:
      "Maintain traceable records of reviews and documented improvements.",
    icon: History,
  },
];

const performanceStandards = [
  "Use measurable and clearly defined performance indicators.",
  "Base assessments on verified evidence and documented outcomes.",
  "Apply consistent assessment criteria across comparable partnerships.",
  "Distinguish actual results from estimates and projections.",
  "Record the assessment period and responsible reviewer.",
  "Document performance gaps fairly and accurately.",
  "Protect confidential partner evaluation information.",
  "Provide appropriate opportunities for review and clarification.",
  "Track approved corrective actions and follow-up assessments.",
  "Maintain an auditable history of performance decisions.",
];

export default function PartnershipPerformancePage() {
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
            PARTNERSHIP MANAGEMENT / PERFORMANCE
          </div>

          <h1>Partnership Performance</h1>

          <p>
            A central performance administration workspace
            designed to organise partner evaluations,
            project delivery progress, contractual
            commitments, strategic objectives,
            collaboration outcomes and performance
            reporting across VANTAGE X GROUP LTD —
            Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Performance monitoring — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Evidence-based performance evaluation</strong>

            <p>
              Partnership performance should be evaluated
              using consistent criteria, verified evidence
              and clearly documented objectives. Proposed
              indicators on this page are not actual partner
              scores or verified business results. No live
              performance data is currently connected.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PERFORMANCE ADMINISTRATION
              </span>

              <h2>Performance management areas</h2>

              <p>
                Proposed departments for monitoring
                partnership effectiveness and progress.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {performanceAreas.map((area) => {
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
                PERFORMANCE MEASUREMENT
              </span>

              <h2>Proposed performance indicators</h2>

              <p>
                Potential indicators for evaluating
                partnership progress and effectiveness.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {performanceIndicators.map((indicator, index) => (
              <div
                className="information-row"
                key={indicator.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Target size={17} />

                <div>
                  <strong>{indicator.title}</strong>
                  <p>{indicator.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PERFORMANCE REVIEW PROCESS
              </span>

              <h2>Proposed review lifecycle</h2>

              <p>
                A structured approach to performance
                assessment and improvement.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedReviewStages.map((stage, index) => (
              <div
                className="information-row"
                key={stage.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <ClipboardList size={17} />

                <div>
                  <strong>{stage.title}</strong>
                  <p>{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PERFORMANCE RECORD STRUCTURE
              </span>

              <h2>Proposed review information fields</h2>

              <p>
                Information fields to consider when
                implementing performance monitoring.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedPerformanceFields.map((field, index) => (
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
                PERFORMANCE INTELLIGENCE
              </span>

              <h2>Planned performance tools</h2>

              <p>
                Future tools for monitoring and reporting
                partnership outcomes.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {performanceTools.map((tool) => {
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
                PERFORMANCE GOVERNANCE
              </span>

              <h2>Performance evaluation standards</h2>

              <p>
                Principles for fair, consistent and
                accountable partner assessment.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {performanceStandards.map((standard) => (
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

          <h2>No live performance data connected</h2>

          <p>
            This workspace does not currently retrieve
            partner performance records, calculate actual
            performance scores, monitor live project
            milestones or generate verified business
            reports. Operational reporting requires
            connected and verified data sources,
            authorised assessment rules and audit controls.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified performance integration.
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
            
