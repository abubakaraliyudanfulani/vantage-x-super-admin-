
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  Globe,
  FileText,
  Image,
  Share2,
  ShieldCheck,
  CheckCircle2,
  BarChart3,
  Settings2,
} from "lucide-react";

const seoAreas = [
  {
    title: "Page Titles",
    description:
      "Manage descriptive titles for the pages of the corporate website.",
    icon: FileText,
  },
  {
    title: "Meta Descriptions",
    description:
      "Prepare concise descriptions that explain each page to search users.",
    icon: Search,
  },
  {
    title: "Search Engine Indexing",
    description:
      "Review which public pages should be available to search engines.",
    icon: Globe,
  },
  {
    title: "Social Sharing Metadata",
    description:
      "Prepare page titles, descriptions and images for social media sharing.",
    icon: Share2,
  },
  {
    title: "Image Accessibility",
    description:
      "Organise alternative text for meaningful website images.",
    icon: Image,
  },
  {
    title: "SEO Performance",
    description:
      "Provide a future workspace for verified search performance reports.",
    icon: BarChart3,
  },
];

const recommendedChecks = [
  "Every important page has a unique title.",
  "Page descriptions accurately represent their content.",
  "Images have appropriate alternative text.",
  "Public pages use secure HTTPS addresses.",
  "Internal links lead to the correct pages.",
  "Search engine indexing rules are reviewed.",
  "Social sharing previews use approved brand assets.",
];

export default function SEOManagementPage() {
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
            WEBSITE MANAGEMENT / DIGITAL VISIBILITY
          </div>

          <h1>SEO Management</h1>

          <p>
            A central workspace for organising the search engine
            optimisation strategy of VANTAGE X GROUP LTD, improving
            website discoverability and maintaining consistent
            corporate information across digital search platforms.
          </p>

          <div className="workspace-status">
            <span />
            SEO administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Controlled search visibility</strong>
            <p>
              This is currently a planning and administration
              interface. It is not connected to the live website
              metadata, Google Search Console or any search
              analytics service. Changes made here do not affect
              public search results.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                SEARCH OPTIMISATION
              </span>
              <h2>SEO management areas</h2>
              <p>
                Organise the major components of the company's
                search visibility strategy.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {seoAreas.map((area) => {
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
                CORPORATE SEARCH IDENTITY
              </span>
              <h2>Website identity</h2>
              <p>
                Reference information for the corporate search
                presence of VANTAGE X.
              </p>
            </div>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <Globe size={17} />
              <span>Organisation: VANTAGE X GROUP LTD</span>
            </div>

            <div className="information-row">
              <FileText size={17} />
              <span>Business identity: Estates & Co.</span>
            </div>

            <div className="information-row">
              <Search size={17} />
              <span>
                Primary location: Kano State, Nigeria
              </span>
            </div>

            <div className="information-row">
              <Share2 size={17} />
              <span>
                Brand tagline: Building Value. Creating Opportunities.
              </span>
            </div>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                QUALITY CONTROL
              </span>
              <h2>SEO review checklist</h2>
              <p>
                Recommended checks before publishing website
                content and metadata.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {recommendedChecks.map((check) => (
              <div
                className="information-row"
                key={check}
              >
                <CheckCircle2 size={17} />
                <span>{check}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Settings2 size={34} />

          <h2>Search optimisation tools are awaiting connection</h2>

          <p>
            Future integrations may include verified website
            metadata management, sitemap monitoring, indexing
            diagnostics and search performance reporting.
            External services will require authorised connections.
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
