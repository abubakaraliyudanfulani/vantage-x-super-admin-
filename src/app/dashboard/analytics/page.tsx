
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Activity,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  ChartNoAxesCombined,
  Globe,
  LineChart,
  PieChart,
  TrendingUp,
  Users,
} from "lucide-react";

const analyticsAreas = [
  {
    title: "Executive Performance Overview",
    description:
      "Prepare a consolidated overview of verified business performance and important organisational indicators.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Website Analytics",
    description:
      "Analyse available website traffic, visitor activity, page engagement and digital performance.",
    icon: Globe,
  },
  {
    title: "User & Registration Analytics",
    description:
      "Understand verified registration trends, account activity and platform membership patterns.",
    icon: Users,
  },
  {
    title: "Investor Analytics",
    description:
      "Review investor applications, engagement, opportunity interest and verified investment activity.",
    icon: TrendingUp,
  },
  {
    title: "Client Analytics",
    description:
      "Analyse client enquiries, service activity, property interests and customer engagement.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Partnership Analytics",
    description:
      "Review partnership applications, collaboration activity and available partner performance indicators.",
    icon: LineChart,
  },
  {
    title: "Community Analytics",
    description:
      "Understand available membership, publication, engagement and community activity trends.",
    icon: Activity,
  },
  {
    title: "Financial Analytics",
    description:
      "Prepare analytical summaries using verified revenue, expenditure and transaction records.",
    icon: PieChart,
  },
  {
    title: "Growth & Trend Analysis",
    description:
      "Identify changes over time, business growth patterns and operational performance trends.",
    icon: BarChart3,
  },
  {
    title: "Management Reports",
    description:
      "Prepare structured reports for executive review, planning and informed decision-making.",
    icon: BrainCircuit,
  },
];

const analyticsPrinciples = [
  "All reported figures must come from verified data sources.",
  "Unavailable information must be clearly identified rather than estimated.",
  "Reports should support monthly, quarterly and annual analysis.",
  "Sensitive business information must respect administrator permissions.",
  "Analytical findings should distinguish observed facts from predictions.",
  "Exported reports must preserve accuracy and reporting context.",
];

export default function AnalyticsManagementPage() {
  return (
    <main className="workspace-page">
      <header className="workspace-topbar">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          <span>Back to Executive Dashboard</span>
        </Link>

        <div className="workspace-brand">
          <span className="workspace-brand-mark">VX</span>
          <span>
            VANTAGE X
            <small>SUPER ADMINISTRATION</small>
          </span>
        </div>
      </header>

      <section className="workspace-hero">
        <div className="workspace-eyebrow">
          ANALYTICS & INTELLIGENCE
        </div>

        <h1>Business Analytics & Performance Intelligence</h1>

        <p>
          A central analytical environment designed to help VANTAGE X leadership
          understand website performance, user registrations, investor
          engagement, client relationships, partnership development, community
          activity, financial performance and organisational growth.
        </p>

        <div className="workspace-hero-tags">
          <span>
            <BarChart3 size={15} />
            Performance analytics
          </span>
          <span>
            <BrainCircuit size={15} />
            Business intelligence
          </span>
          <span>
            <TrendingUp size={15} />
            Growth insights
          </span>
        </div>
      </section>

      <section className="workspace-section">
        <div className="workspace-section-heading">
          <div>
            <span className="workspace-eyebrow">
              ANALYTICS & REPORTING DEPARTMENTS
            </span>
            <h2>Business Intelligence Centre</h2>
            <p>
              A structured overview of the analytical functions planned for
              executive monitoring and informed decision-making.
            </p>
          </div>
        </div>

        <div className="workspace-grid">
          {analyticsAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="workspace-card" key={area.title}>
                <div className="workspace-card-icon">
                  <Icon size={21} />
                </div>

                <div className="workspace-card-content">
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>

                <div className="workspace-card-footer">
                  <span>Workspace prepared</span>
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="workspace-information">
        <div className="workspace-information-icon">
          <CheckCircle2 size={25} />
        </div>

        <div>
          <span className="workspace-eyebrow">
            DATA INTEGRITY & ANALYTICAL GOVERNANCE
          </span>

          <h2>Decisions Built on Verified Information</h2>

          <p>
            This initial workspace establishes the analytics structure. It
            does not currently collect visitor data, generate live business
            metrics or produce verified performance reports. Those capabilities
            will require approved data sources, appropriate privacy controls
            and carefully validated reporting logic.
          </p>

          <ul>
            {analyticsPrinciples.map((principle) => (
              <li key={principle}>
                <CheckCircle2 size={16} />
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="workspace-footer">
        <span>VANTAGE X GROUP LTD — Estates & Co.</span>
        <span>Building Value. Creating Opportunities.</span>
      </footer>
    </main>
  );
}
