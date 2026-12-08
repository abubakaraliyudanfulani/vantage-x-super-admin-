
import Link from "next/link";
import {
  ArrowLeft,
  ChartNoAxesCombined,
  TrendingUp,
  TrendingDown,
  Users,
  BriefcaseBusiness,
  FileBarChart,
  CalendarDays,
  ShieldCheck,
  Target,
  Activity,
  ClipboardList,
  Database,
  Clock3,
  CheckCircle2,
  CircleDollarSign,
} from "lucide-react";

const performanceAreas = [
  {
    title: "Investor Portfolio Overview",
    description:
      "Organise authorised portfolio information and investment participation records.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Performance Reports",
    description:
      "Prepare structured reports using verified investment and project information.",
    icon: FileBarChart,
  },
  {
    title: "Investment Progress",
    description:
      "Monitor documented investment progress and relevant project milestones.",
    icon: TrendingUp,
  },
  {
    title: "Investor Engagement",
    description:
      "Review investor participation, communications and administrative engagement.",
    icon: Users,
  },
  {
    title: "Performance Indicators",
    description:
      "Define measurable indicators for consistent and transparent reporting.",
    icon: Target,
  },
  {
    title: "Historical Analysis",
    description:
      "Organise historical performance information for authorised comparisons.",
    icon: Activity,
  },
];

const performanceIndicators = [
  "Verified investment contributions",
  "Portfolio allocation",
  "Project milestone progress",
  "Documented investment income",
  "Verified expenses and deductions",
  "Investor participation",
  "Reporting periods",
  "Outstanding administrative requirements",
];

const reportingStandards = [
  "Use verified financial records as the source of reported figures.",
  "Clearly distinguish projected figures from actual results.",
  "Identify the reporting period and calculation method.",
  "Document assumptions and relevant limitations.",
  "Restrict confidential reports to authorised users.",
  "Preserve historical reports and approval records.",
];

export default function InvestorPerformancePage() {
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
            INVESTOR MANAGEMENT / PERFORMANCE & REPORTING
          </div>

          <h1>Investor Performance</h1>

          <p>
            A central reporting and oversight workspace
            designed to organise investor portfolio
            information, investment performance indicators,
            project progress and historical reports across
            VANTAGE X GROUP LTD.
          </p>

          <div className="workspace-status">
            <span />
            Performance reporting — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Accuracy before performance reporting</strong>
            <p>
              This workspace currently contains no live
              financial calculations or verified investor
              performance data. Actual returns, profits,
              losses and portfolio valuations must only
              be calculated from authorised and verified
              financial records.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PERFORMANCE ADMINISTRATION
              </span>

              <h2>Management areas</h2>

              <p>
                The planned capabilities for investor
                performance oversight.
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
                PERFORMANCE MEASUREMENT
              </span>

              <h2>Proposed performance indicators</h2>

              <p>
                Indicators that may be included in
                future verified performance reports.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {performanceIndicators.map((indicator, index) => (
              <div
                className="information-row"
                key={indicator}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <CheckCircle2 size={17} />

                <span>{indicator}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                REPORTING FRAMEWORK
              </span>

              <h2>Reporting standards</h2>

              <p>
                Principles for reliable, transparent
                and responsible investor reporting.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {reportingStandards.map((standard) => (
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

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE REPORTING TOOLS
              </span>

              <h2>Performance intelligence</h2>

              <p>
                Planned tools for structured investment
                reporting and administrative oversight.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <ChartNoAxesCombined size={22} />
              </div>

              <h3>Portfolio Analysis</h3>

              <p>
                Review verified portfolio information
                across authorised investment categories.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <CalendarDays size={22} />
              </div>

              <h3>Periodic Reporting</h3>

              <p>
                Organise performance reports by monthly,
                quarterly and annual reporting periods.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <ClipboardList size={22} />
              </div>

              <h3>Performance Review</h3>

              <p>
                Maintain documented reviews, observations
                and authorised administrative decisions.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <CircleDollarSign size={22} />
              </div>

              <h3>Financial Reconciliation</h3>

              <p>
                Compare reported investment information
                with verified financial records.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>Performance data is not connected</h2>

          <p>
            No investor returns, profits, losses,
            portfolio valuations or performance
            statistics are currently being retrieved
            or calculated by this workspace. Live
            reporting will require verified data sources,
            authorised calculations and appropriate
            financial controls.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Awaiting verified performance integration.</span>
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
