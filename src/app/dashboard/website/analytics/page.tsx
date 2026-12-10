
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Users,
  Eye,
  Globe,
  MousePointerClick,
  Monitor,
  Smartphone,
  ShieldCheck,
  Activity,
  Clock3,
  TrendingUp,
} from "lucide-react";

const analyticsAreas = [
  {
    title: "Visitor Overview",
    description:
      "Review verified website visitor totals and traffic trends.",
    icon: Users,
  },
  {
    title: "Page Views",
    description:
      "Understand which public website pages attract the most attention.",
    icon: Eye,
  },
  {
    title: "Visitor Engagement",
    description:
      "Evaluate meaningful interactions and visitor engagement.",
    icon: MousePointerClick,
  },
  {
    title: "Geographical Insights",
    description:
      "Review aggregated visitor locations where reliable analytics data is available.",
    icon: Globe,
  },
  {
    title: "Device Analytics",
    description:
      "Understand traffic from desktop, tablet and mobile devices.",
    icon: Monitor,
  },
  {
    title: "Traffic Performance",
    description:
      "Monitor traffic sources and historical performance trends.",
    icon: TrendingUp,
  },
];

const futureReports = [
  "Daily and monthly visitor reports",
  "Popular pages and content performance",
  "Traffic sources and referral channels",
  "Mobile, tablet and desktop usage",
  "Visitor engagement and navigation patterns",
  "Portal entry and conversion measurements",
  "Website availability and performance monitoring",
];

export default function WebsiteAnalyticsPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/website"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Website Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            WEBSITE MANAGEMENT / DATA & PERFORMANCE
          </div>

          <h1>Website Analytics</h1>

          <p>
            A central analytical workspace designed to help
            VANTAGE X GROUP LTD understand website performance,
            visitor engagement, digital reach and the effectiveness
            of its online presence.
          </p>

          <div className="workspace-status">
            <span />
            Analytics administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Verified data only</strong>
            <p>
              No live visitor tracking or analytics provider is
              connected to this workspace. Figures are intentionally
              not fabricated. Visitor information will only appear
              after an authorised analytics integration is verified.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PERFORMANCE INTELLIGENCE
              </span>
              <h2>Analytics management areas</h2>
              <p>
                Organise the key dimensions of corporate website
                performance measurement.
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
                ANALYTICS CATEGORIES
              </span>
              <h2>Future reporting capabilities</h2>
              <p>
                The reports that may become available after
                connecting an appropriate analytics source.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {futureReports.map((report) => (
              <div
                className="information-row"
                key={report}
              >
                <BarChart3 size={17} />
                <span>{report}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DIGITAL ACCESS
              </span>
              <h2>Visitor technology</h2>
              <p>
                Future reports may distinguish visitor access
                by device category.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <Monitor size={22} />
              </div>
              <h3>Desktop Visitors</h3>
              <p>
                Website usage from desktop and laptop computers.
              </p>
              <div className="card-bottom">
                <span className="pending-dot" />
                <span>Awaiting data</span>
              </div>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Smartphone size={22} />
              </div>
              <h3>Mobile Visitors</h3>
              <p>
                Website usage from smartphones and mobile devices.
              </p>
              <div className="card-bottom">
                <span className="pending-dot" />
                <span>Awaiting data</span>
              </div>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <Activity size={22} />
              </div>
              <h3>Visitor Activity</h3>
              <p>
                Aggregated engagement and navigation activity.
              </p>
              <div className="card-bottom">
                <span className="pending-dot" />
                <span>Awaiting data</span>
              </div>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Clock3 size={34} />

          <h2>Analytics dashboard is awaiting connection</h2>

          <p>
            Once an approved analytics provider is connected,
            authorised administrators can review verified
            performance reports, compare time periods and
            monitor the corporate website&apos;s digital reach.
          </p>
        </section>

        <footer className="workspace-footer">
          <span>VANTAGE X GROUP LTD — Estates & Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </footer>
      </div>
    </main>
  );
    }
