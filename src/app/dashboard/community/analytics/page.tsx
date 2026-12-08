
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
  CalendarDays,
  ClipboardList,
  FileText,
  ShieldCheck,
  Database,
  Clock3,
  CheckCircle2,
  Video,
  Heart,
  MessageCircle,
  Eye,
  Target,
  Globe,
  Award,
  Download,
  History,
} from "lucide-react";

const analyticsAreas = [
  {
    title: "Community Growth",
    description:
      "Understand membership growth and changes in the Community population over time.",
    icon: TrendingUp,
  },
  {
    title: "Member Analytics",
    description:
      "Organise reporting on membership categories, account activity and participation.",
    icon: Users,
  },
  {
    title: "New Member Registration",
    description:
      "Monitor registration trends and onboarding performance using verified records.",
    icon: UserPlus,
  },
  {
    title: "Content Performance",
    description:
      "Analyse supported content indicators across posts, videos and other publications.",
    icon: Video,
  },
  {
    title: "Engagement Analytics",
    description:
      "Understand reactions, comments, discussions and other recorded interactions.",
    icon: Heart,
  },
  {
    title: "Creator Analytics",
    description:
      "Organise performance reporting for creators and their published content.",
    icon: Award,
  },
  {
    title: "Audience Insights",
    description:
      "Understand audience participation patterns using authorised and appropriately aggregated data.",
    icon: Eye,
  },
  {
    title: "Retention Analytics",
    description:
      "Evaluate returning-member activity across defined reporting periods.",
    icon: Activity,
  },
  {
    title: "Geographic Insights",
    description:
      "Prepare aggregated regional participation reporting where collection is lawful and appropriate.",
    icon: Globe,
  },
  {
    title: "Discussion Analytics",
    description:
      "Understand participation in comments and community conversations.",
    icon: MessageCircle,
  },
  {
    title: "Growth Trends",
    description:
      "Compare verified performance indicators across reporting periods.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Custom Reports",
    description:
      "Structure authorised reports for management review and planning.",
    icon: ClipboardList,
  },
];

const proposedMetrics = [
  {
    title: "Total Registered Members",
    description:
      "Total number of verified Community member accounts.",
  },
  {
    title: "New Registrations",
    description:
      "New member registrations within a selected reporting period.",
  },
  {
    title: "Active Members",
    description:
      "Members meeting a clearly defined activity threshold.",
  },
  {
    title: "Published Content",
    description:
      "Total approved and published posts, videos and other content.",
  },
  {
    title: "Content Views",
    description:
      "Verified content views according to the platform's measurement rules.",
  },
  {
    title: "Reactions and Likes",
    description:
      "Recorded reactions and likes across supported content types.",
  },
  {
    title: "Comments",
    description:
      "Recorded comments and discussion contributions.",
  },
  {
    title: "Creator Participation",
    description:
      "Number of active creators and their published contributions.",
  },
  {
    title: "Member Retention",
    description:
      "Proportion of members returning during a defined period.",
  },
  {
    title: "Report Resolution",
    description:
      "Complaint resolution indicators based on verified case records.",
  },
  {
    title: "Platform Availability",
    description:
      "Availability and reliability indicators from approved monitoring services.",
  },
  {
    title: "Engagement Rate",
    description:
      "A consistently defined ratio of qualifying interactions to an appropriate audience measure.",
  },
];

const reportingTools = [
  {
    title: "Analytics Dashboard",
    description:
      "Present verified Community indicators in an organised management view.",
    icon: BarChart3,
  },
  {
    title: "Performance Comparisons",
    description:
      "Compare selected reporting periods using consistent measurement definitions.",
    icon: PieChart,
  },
  {
    title: "Date Range Analysis",
    description:
      "Organise reports by day, week, month, quarter or year.",
    icon: CalendarDays,
  },
  {
    title: "Report Generation",
    description:
      "Prepare management reports using authorised and verified data.",
    icon: FileText,
  },
  {
    title: "Data Export",
    description:
      "Plan controlled export of approved analytics reports.",
    icon: Download,
  },
  {
    title: "Historical Analysis",
    description:
      "Preserve reporting history for meaningful performance comparisons.",
    icon: History,
  },
];

const analyticsStandards = [
  "Use verified data sources for all published analytics.",
  "Clearly define every metric and its calculation method.",
  "Distinguish actual measurements from estimates and projections.",
  "Avoid presenting missing information as zero activity.",
  "Protect personal information in reports and exports.",
  "Restrict sensitive analytics to authorised administrators.",
  "Use consistent reporting periods when comparing performance.",
  "Document data sources, limitations and reporting dates.",
  "Avoid misleading comparisons or unsupported conclusions.",
];

export default function CommunityAnalyticsPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/community"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Community Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            COMMUNITY MANAGEMENT / BUSINESS INTELLIGENCE
          </div>

          <h1>Community Analytics &amp; Intelligence</h1>

          <p>
            A central analytics framework for understanding
            VANTAGE X COMMUNITY growth, membership,
            content performance, creator activity,
            engagement trends, platform operations and
            long-term development through reliable data.
          </p>

          <div className="workspace-status">
            <span />
            Analytics services — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Reliable data. Responsible intelligence.</strong>

            <p>
              Analytics must be based on verified sources,
              clearly defined measurements and appropriate
              privacy protections. This page currently
              contains no live statistics, charts, visitor
              records or connected analytics provider.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ANALYTICS DEPARTMENTS
              </span>

              <h2>Community intelligence areas</h2>

              <p>
                Twelve proposed areas for comprehensive
                Community performance analysis.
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
                PERFORMANCE MEASUREMENTS
              </span>

              <h2>Proposed Community metrics</h2>

              <p>
                These indicators may be calculated when
                the relevant verified data sources are connected.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {proposedMetrics.map((metric, index) => (
              <article
                className="management-card"
                key={metric.title}
              >
                <div className="area-icon">
                  <ChartNoAxesCombined size={22} />
                </div>

                <h3>{metric.title}</h3>

                <p>{metric.description}</p>

                <div className="card-bottom">
                  <span className="pending-dot" />
                  <span>
                    {String(index + 1).padStart(2, "0")} — Awaiting data
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                REPORTING AND ANALYSIS
              </span>

              <h2>Planned analytics tools</h2>

              <p>
                Future capabilities for reviewing,
                comparing and reporting Community performance.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {reportingTools.map((tool) => {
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
                DATA GOVERNANCE
              </span>

              <h2>Analytics quality standards</h2>

              <p>
                Standards for accurate, secure and
                meaningful Community reporting.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {analyticsStandards.map((standard) => (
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
                STRATEGIC OBJECTIVES
              </span>

              <h2>What Community intelligence should achieve</h2>

              <p>
                The intended business value of the analytics
                administration framework.
              </p>
            </div>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <TrendingUp size={18} />
              <div>
                <strong>Understand platform growth</strong>
                <p>
                  Identify verified growth patterns and
                  changes in member participation.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Users size={18} />
              <div>
                <strong>Improve member experience</strong>
                <p>
                  Use responsible insights to understand
                  member needs and participation.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Video size={18} />
              <div>
                <strong>Support content development</strong>
                <p>
                  Understand content performance and
                  identify opportunities for improvement.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Target size={18} />
              <div>
                <strong>Support strategic decisions</strong>
                <p>
                  Provide reliable information for
                  operational and long-term planning.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Clock3 size={18} />
              <div>
                <strong>Measure performance over time</strong>
                <p>
                  Compare consistent indicators across
                  meaningful reporting periods.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live analytics data connected</h2>

          <p>
            Community membership statistics, content
            views, reactions, comments, creator metrics,
            retention, visitor analytics and platform
            performance are not currently connected.
            Future analytics must use verified data sources
            and respect existing database permissions.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified analytics integration.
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
