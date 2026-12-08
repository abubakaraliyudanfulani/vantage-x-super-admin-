import Link from "next/link";
import {
  ArrowLeft,
  Users,
  FileText,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  MessagesSquare,
  ShieldCheck,
  Wallet,
  ClipboardCheck,
  Clock3,
  Database,
  ArrowUpRight,
} from "lucide-react";

const investorAreas = [
  {
    title: "Investor Applications",
    description:
      "Review prospective investor applications, application progress and administrative decisions.",
    icon: FileText,
  },
  {
    title: "Investor Directory",
    description:
      "Oversee registered investor accounts and their verified membership information.",
    icon: Users,
  },
  {
    title: "Investment Opportunities",
    description:
      "Organise investment opportunities presented through the Investor Portal.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Investment Projects",
    description:
      "Monitor investment-related projects and their administrative information.",
    icon: Building2,
  },
  {
    title: "Investment Records",
    description:
      "Provide a controlled workspace for reviewing verified investment records.",
    icon: Wallet,
  },
  {
    title: "Investor Performance",
    description:
      "Prepare analytical reporting for verified investor and project information.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Investor Communications",
    description:
      "Organise official announcements, investor notices and communication records.",
    icon: MessagesSquare,
  },
  {
    title: "Investor Documents",
    description:
      "Oversee approved investor documents and relevant administrative records.",
    icon: ClipboardCheck,
  },
];

const oversightPrinciples = [
  "Protect investor confidentiality and personal information.",
  "Verify application records before making administrative decisions.",
  "Maintain traceable records of authorised administrative actions.",
  "Keep investment information accurate and appropriately approved.",
  "Separate administrative access from investor account permissions.",
  "Preserve the existing Investor Portal and its underlying records.",
];

export default function InvestorManagementPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Executive Dashboard
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            VANTAGE X SUPER ADMINISTRATION / INVESTMENT OPERATIONS
          </div>

          <h1>Investor Portal Management</h1>

          <p>
            A central administrative department for overseeing
            investor relations, application administration,
            investment opportunities, project information,
            investor records and official communications across
            the VANTAGE X investment ecosystem.
          </p>

          <div className="workspace-status">
            <span />
            Investor administration — integration verification required
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Investor data protection</strong>
            <p>
              This dashboard currently provides an administrative
              structure only. Live investor records and transactions
              are not being retrieved or modified here. Existing
              Investor Portal authentication, database structures,
              permissions and records will be preserved.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                INVESTOR OPERATIONS
              </span>

              <h2>Management departments</h2>

              <p>
                The principal areas of investor administration
                planned for the Super Administration Centre.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {investorAreas.map((area) => {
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

                    <ArrowUpRight
                      size={17}
                      className="card-arrow"
                    />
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
                ADMINISTRATIVE OVERSIGHT
              </span>

              <h2>Investor administration priorities</h2>

              <p>
                Important operational principles for managing
                investor information responsibly.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {oversightPrinciples.map((principle) => (
              <div
                className="information-row"
                key={principle}
              >
                <ShieldCheck size={17} />
                <span>{principle}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>Investor data connection is awaiting verification</h2>

          <p>
            After verifying the existing Investor Portal database,
            authorised access permissions and available records,
            we can connect the relevant administrative functions
            without disrupting the current platform.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Live investor information has not yet been connected.</span>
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
