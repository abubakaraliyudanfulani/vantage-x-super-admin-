
import Link from "next/link";
import {
  ArrowLeft,
  ChartNoAxesCombined,
  Users,
  UserPlus,
  Activity,
  TrendingUp,
  BarChart3,
  PieChart,
  Target,
  CalendarDays,
  ClipboardList,
  FileText,
  ShieldCheck,
  Database,
  Clock3,
  CheckCircle2,
  Building2,
  BriefcaseBusiness,
  Globe,
  Eye,
  MessageCircle,
  Wallet,
} from "lucide-react";

const analyticsAreas = [
  {
    title: "Client Growth Analytics",
    description:
      "Structure reports examining client registration and growth trends.",
    icon: TrendingUp,
  },
  {
    title: "Client Registration Analytics",
    description:
      "Organise reporting on new registrations and registration patterns.",
    icon: UserPlus,
  },
  {
    title: "Client Engagement",
    description:
      "Plan analysis of client interactions and engagement activities.",
    icon: Activity,
  },
  {
    title: "Client Demographics",
    description:
      "Structure authorised aggregate reporting about client classifications.",
    icon: Users,
  },
  {
    title: "Service Performance",
    description:
      "Organise reporting on service delivery and client service activity.",
    icon: BarChart3,
  },
  {
    title: "Project Analytics",
    description:
      "Prepare reporting structures for client participation in projects.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Communication Analytics",
    description:
      "Plan analysis of client communication and notification activity.",
    icon: MessageCircle,
  },
  {
    title: "Financial Analytics",
    description:
      "Structure reporting for verified client-related financial records.",
    icon: Wallet,
  },
];

const proposedMetrics = [
  {
    title: "Total Registered Clients",
    description:
      "Number of verified client accounts within the connected system.",
    icon: Users,
  },
  {
    title: "New Client Registrations",
    description:
      "New registrations recorded within a selected reporting period.",
    icon: UserPlus,
  },
  {
    title: "Active Client Accounts",
    description:
      "Accounts classified as active under verified account rules.",
    icon: Activity,
  },
  {
    title: "Client Retention",
    description:
      "A measure of clients who remain engaged over a defined period.",
    icon: TrendingUp,
  },
  {
    title: "Open Support Cases",
    description:
      "Number of unresolved support cases in the connected support system.",
    icon: MessageCircle,
  },
  {
    title: "Project Participation",
    description:
      "Client participation recorded against authorised projects.",
    icon: Building2,
  },
];

const reportingCategories = [
  "Client registration reports",
  "Client growth and retention reports",
  "Account status reports",
  "Client service usage reports",
  "Project participation reports",
  "Support and complaints reports",
  "Communication activity reports",
  "Verified financial summaries",
  "Client activity reports",
  "Management performance reports",
];

const reportingPeriods = [
  "Daily reporting",
  "Weekly reporting",
  "Monthly reporting",
  "Quarterly reporting",
  "Annual reporting",
  "Custom date-range reporting",
];

const analyticsPrinciples = [
  "Use verified data sources for every published metric.",
  "Clearly identify the reporting period and measurement method.",
  "Separate actual figures from estimates and projections.",
  "Avoid presenting unavailable data as zero.",
  "Restrict personal information to authorised reporting purposes.",
  "Use aggregated reporting where individual identities are unnecessary.",
  "Maintain traceable reporting definitions and data sources.",
  "Review data quality before distributing management reports.",
];

const futureCapabilities = [
  {
    title: "Interactive Analytics Dashboard",
    description:
      "Introduce interactive reports based on verified client data.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Growth Visualisation",
    description:
      "Display verified client growth and registration trends.",
    icon: TrendingUp,
  },
  {
    title: "Report Generation",
    description:
      "Prepare authorised reports for management review and distribution.",
    icon: FileText,
  },
  {
    title: "Date Range Analysis",
    description:
      "Compare reporting periods using consistent measurement definitions.",
    icon: CalendarDays,
  },
  {
    title: "Performance Comparison",
    description:
      "Compare relevant client service indicators across reporting periods.",
    icon: PieChart,
  },
  {
    title: "Analytics Export",
    description:
      "Provide controlled export of approved reports and summaries.",
    icon: ClipboardList,
  },
];

export default function ClientAnalyticsPage() {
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
            CLIENT MANAGEMENT / ANALYTICS & REPORTING
          </div>

          <h1>Client Analytics Centre</h1>

          <p>
            A central reporting and business intelligence
            workspace designed to organise client growth
            analysis, registration trends, engagement
            indicators, service performance, project
            participation and management reporting across
            VANTAGE X GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Client analytics — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Reliable data. Meaningful decisions.</strong>

            <p>
              Management decisions should be based on
              accurate, traceable and appropriately
              interpreted information. This workspace
              currently provides a reporting framework
              only. It does not retrieve live client data,
              calculate actual business performance or
              generate verified analytics.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ANALYTICS ADMINISTRATION
              </span>

              <h2>Client analytics areas</h2>

              <p>
                Planned reporting departments for
                understanding client operations.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {analyticsAreas.map((area) => {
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
                KEY PERFORMANCE INDICATORS
              </span>

              <h2>Proposed client performance indicators</h2>

              <p>
                Illustrative metrics to be calculated
                only when reliable data becomes available.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {proposedMetrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <article
                  className="management-card"
                  key={metric.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{metric.title}</h3>

                  <p>{metric.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Awaiting verified data</span>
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
                REPORTING STRUCTURE
              </span>

              <h2>Management reporting categories</h2>

              <p>
                Proposed reports for executive and
                operational decision-making.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {reportingCategories.map((category, index) => (
              <div
                className="information-row"
                key={category}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileText size={17} />

                <span>{category}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                REPORTING PERIODS
              </span>

              <h2>Proposed reporting schedules</h2>

              <p>
                Reporting intervals for future
                management analysis.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {reportingPeriods.map((period, index) => (
              <div
                className="information-row"
                key={period}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <CalendarDays size={17} />

                <span>{period}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE ANALYTICS TOOLS
              </span>

              <h2>Planned analytics capabilities</h2>

              <p>
                Capabilities to be considered after
                verified data sources and reporting
                requirements have been established.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {futureCapabilities.map((capability) => {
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
                DATA GOVERNANCE
              </span>

              <h2>Analytics accuracy and reporting standards</h2>

              <p>
                Principles for trustworthy business
                intelligence and responsible reporting.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {analyticsPrinciples.map((principle) => (
              <div
                className="information-row"
                key={principle}
              >
                <CheckCircle2 size={17} />
                <span>{principle}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No verified analytics source connected</h2>

          <p>
            This workspace is not yet connected to a
            verified client reporting database or
            analytics provider. No live totals,
            performance percentages, growth rates or
            financial figures are being displayed.
            Future analytics will depend on verified
            source data, documented calculations and
            appropriate access permissions.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Awaiting verified analytics integration.</span>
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
                
