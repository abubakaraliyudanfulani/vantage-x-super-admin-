
import Link from "next/link";
import {
  ArrowLeft,
  ChartNoAxesCombined,
  BarChart3,
  BriefcaseBusiness,
  Users,
  Handshake,
  Globe2,
  Wallet,
  CalendarDays,
  FileText,
  Download,
  TrendingUp,
  PieChart,
  Target,
  Activity,
  ShieldCheck,
  Lightbulb,
} from "lucide-react";

const intelligenceAreas = [
  {
    title: "Executive Performance Reports",
    description:
      "Bring together verified organisational indicators to support executive oversight and strategic planning.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Financial Performance Analysis",
    description:
      "Analyse recorded revenue, expenses, outstanding payments and financial performance indicators.",
    icon: Wallet,
  },
  {
    title: "Investor Performance Intelligence",
    description:
      "Understand investor registrations, application trends, engagement and investment-related activity.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Client Performance Analysis",
    description:
      "Review client enquiries, service requests, response patterns and customer engagement.",
    icon: Users,
  },
  {
    title: "Partnership Performance",
    description:
      "Analyse partnership applications, collaboration activity and recorded partnership outcomes.",
    icon: Handshake,
  },
  {
    title: "Community Analytics",
    description:
      "Understand membership growth, engagement trends, content activity and moderation indicators.",
    icon: Activity,
  },
  {
    title: "Website Traffic Intelligence",
    description:
      "Review verified visitor information, traffic sources, page engagement and website performance.",
    icon: Globe2,
  },
  {
    title: "Monthly Business Reports",
    description:
      "Prepare structured monthly reports for management review and organisational accountability.",
    icon: CalendarDays,
  },
  {
    title: "Quarterly Performance Reports",
    description:
      "Compare verified performance indicators across quarterly reporting periods.",
    icon: BarChart3,
  },
  {
    title: "Annual Business Reports",
    description:
      "Organise annual operational, financial and strategic performance reporting.",
    icon: FileText,
  },
  {
    title: "Business Trend Analysis",
    description:
      "Identify meaningful patterns in available data without presenting assumptions as confirmed facts.",
    icon: TrendingUp,
  },
  {
    title: "Strategic Opportunity Analysis",
    description:
      "Support management with evidence-based insights into organisational opportunities and priorities.",
    icon: Target,
  },
];

const reportingPrinciples = [
  "Reports must be generated from verified and authorised information.",
  "Financial figures must be traceable to their underlying records.",
  "Estimated, incomplete and confirmed figures must be clearly distinguished.",
  "Reporting periods and calculation methods must be clearly identified.",
  "Only authorised administrators may access confidential business reports.",
  "Important reports should retain their generation date and source information.",
];

export default function BusinessIntelligencePage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          Back to Executive Dashboard
        </Link>

        <section className="workspace-hero">
          <div className="workspace-hero-icon">
            <ChartNoAxesCombined size={27} />
          </div>

          <p className="workspace-eyebrow">
            CENTRAL ADMINISTRATION / BUSINESS INTELLIGENCE
          </p>

          <h1>Business Intelligence & Reporting</h1>

          <p className="workspace-description">
            A central analytical and reporting environment designed to help
            VANTAGE X leadership understand organisational performance,
            evaluate business activities, identify trends and make informed
            strategic decisions.
          </p>

          <div className="workspace-meta">
            <span>
              <PieChart size={15} />
              Business intelligence
            </span>
            <span>
              <ShieldCheck size={15} />
              Verified reporting
            </span>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">ANALYTICAL OPERATIONS</p>
              <h2>Business intelligence departments</h2>
              <p>
                The planned analytical capabilities supporting organisational
                performance measurement and management reporting.
              </p>
            </div>
          </div>

          <div className="workspace-grid">
            {intelligenceAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article className="workspace-card" key={area.title}>
                  <div className="workspace-card-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  <div className="workspace-card-footer">
                    <span>Data integration required</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">REPORTING INFRASTRUCTURE</p>
              <h2>Management reporting tools</h2>
              <p>
                Future tools for producing, reviewing and distributing
                authorised business intelligence reports.
              </p>
            </div>
          </div>

          <div className="workspace-grid workspace-grid-compact">
            <article className="workspace-card">
              <div className="workspace-card-icon">
                <CalendarDays size={21} />
              </div>
              <h3>Reporting Calendar</h3>
              <p>
                Organise monthly, quarterly and annual reporting schedules.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Download size={21} />
              </div>
              <h3>Report Export</h3>
              <p>
                Plan secure PDF, spreadsheet and other approved report
                export formats.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Lightbulb size={21} />
              </div>
              <h3>Management Insights</h3>
              <p>
                Present meaningful findings and evidence-based observations
                for executive review.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <BarChart3 size={21} />
              </div>
              <h3>Performance Comparisons</h3>
              <p>
                Compare verified organisational indicators across defined
                reporting periods.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">REPORTING GOVERNANCE</p>
              <h2>Accuracy and reporting standards</h2>
              <p>
                Business intelligence must be accurate, transparent,
                traceable and protected.
              </p>
            </div>
          </div>

          <div className="workspace-policy">
            {reportingPrinciples.map((principle, index) => (
              <div className="workspace-policy-item" key={principle}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{principle}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-notice">
          <div className="workspace-notice-icon">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3>Business intelligence integration status</h3>
            <p>
              This workspace currently establishes the reporting structure
              and planned analytical capabilities. No live business
              calculations, financial reports, visitor analytics or
              performance figures are being generated here. Actual reports
              will depend on verified data sources, approved calculations,
              secure integrations and appropriate access permissions.
            </p>
          </div>
        </section>

        <div className="workspace-bottom">
          <span>VANTAGE X GROUP LTD — Estates & Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </div>
      </div>
    </main>
  );
            }
