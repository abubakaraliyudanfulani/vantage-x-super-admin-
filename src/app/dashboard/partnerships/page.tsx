
import Link from "next/link";
import {
  ArrowLeft,
  Handshake,
  FileText,
  Users,
  Building2,
  ClipboardCheck,
  FolderKanban,
  FileCheck,
  MessagesSquare,
  Wallet,
  ChartNoAxesCombined,
  Activity,
  ShieldCheck,
  Settings,
  Globe,
  BriefcaseBusiness,
  Clock3,
  CheckCircle2,
  Target,
  Network,
} from "lucide-react";

const partnershipDepartments = [
  {
    number: "01",
    category: "APPLICATION MANAGEMENT",
    title: "Partnership Applications",
    description:
      "Review partnership proposals, evaluate submissions, manage application stages and document approval decisions.",
    href: "/dashboard/partnerships/applications",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    category: "RELATIONSHIP MANAGEMENT",
    title: "Partner Directory",
    description:
      "Organise individual partners, corporate organisations, institutions, developers and strategic business relationships.",
    href: "/dashboard/partnerships/directory",
    icon: Users,
  },
  {
    number: "03",
    category: "PARTNER ONBOARDING",
    title: "Partner Registration",
    description:
      "Structure partner registration, identity verification, organisation information and onboarding procedures.",
    href: "/dashboard/partnerships/registration",
    icon: Building2,
  },
  {
    number: "04",
    category: "AGREEMENT MANAGEMENT",
    title: "Partnership Agreements",
    description:
      "Organise proposed agreements, memoranda of understanding, contractual records, reviews and renewal procedures.",
    href: "/dashboard/partnerships/agreements",
    icon: FileCheck,
  },
  {
    number: "05",
    category: "COLLABORATION MANAGEMENT",
    title: "Partnership Projects",
    description:
      "Monitor collaborative projects, development initiatives, responsibilities, milestones and partnership outcomes.",
    href: "/dashboard/partnerships/projects",
    icon: FolderKanban,
  },
  {
    number: "06",
    category: "FINANCIAL OVERSIGHT",
    title: "Partnership Financial Records",
    description:
      "Structure financial documentation, approved contributions, payment records, shared obligations and financial reviews.",
    href: "/dashboard/partnerships/financial-records",
    icon: Wallet,
  },
  {
    number: "07",
    category: "COMMUNICATION MANAGEMENT",
    title: "Partner Communications",
    description:
      "Organise official correspondence, meeting records, collaboration discussions and partner announcements.",
    href: "/dashboard/partnerships/communications",
    icon: MessagesSquare,
  },
  {
    number: "08",
    category: "DOCUMENT ADMINISTRATION",
    title: "Partnership Documents",
    description:
      "Manage the proposed organisation of agreements, certificates, due diligence documents and collaboration records.",
    href: "/dashboard/partnerships/documents",
    icon: FileText,
  },
  {
    number: "09",
    category: "PERFORMANCE MONITORING",
    title: "Partnership Performance",
    description:
      "Evaluate partnership activities, project progress, engagement indicators and documented outcomes.",
    href: "/dashboard/partnerships/performance",
    icon: ChartNoAxesCombined,
  },
  {
    number: "10",
    category: "ACTIVITY MONITORING",
    title: "Partnership Activity",
    description:
      "Structure activity histories, administrative events, review records and important relationship updates.",
    href: "/dashboard/partnerships/activity",
    icon: Activity,
  },
  {
    number: "11",
    category: "ACCESS GOVERNANCE",
    title: "Partner Access & Permissions",
    description:
      "Plan controlled access, partner account permissions, role assignments and account protection procedures.",
    href: "/dashboard/partnerships/access",
    icon: ShieldCheck,
  },
  {
    number: "12",
    category: "SYSTEM ADMINISTRATION",
    title: "Partnership Configuration",
    description:
      "Organise partnership portal preferences, onboarding policies, security settings and operational configuration.",
    href: "/dashboard/partnerships/configuration",
    icon: Settings,
  },
];

const partnershipTypes = [
  {
    title: "Strategic Business Partnerships",
    description:
      "Long-term business relationships designed to create shared value and new opportunities.",
    icon: Handshake,
  },
  {
    title: "Real Estate Partnerships",
    description:
      "Relationships with property developers, investors, landowners and real estate organisations.",
    icon: Building2,
  },
  {
    title: "Investment Partnerships",
    description:
      "Structured investment relationships subject to appropriate review, documentation and approval.",
    icon: Wallet,
  },
  {
    title: "Corporate Partnerships",
    description:
      "Collaboration with companies, institutions and established organisations.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Development Partnerships",
    description:
      "Joint initiatives supporting infrastructure, business development and strategic projects.",
    icon: Network,
  },
  {
    title: "Institutional Partnerships",
    description:
      "Potential relationships with public institutions, professional bodies and other organisations.",
    icon: Globe,
  },
];

const partnershipPrinciples = [
  "Verify partner identity and relevant organisational information.",
  "Evaluate proposals against documented business objectives.",
  "Maintain appropriate due diligence and approval procedures.",
  "Document agreed responsibilities and obligations.",
  "Protect confidential partnership information.",
  "Maintain traceable agreement and review records.",
  "Monitor collaboration outcomes using verified information.",
  "Require appropriate authorisation for sensitive decisions.",
];

const proposedStages = [
  "Initial partnership enquiry",
  "Application submitted",
  "Preliminary assessment",
  "Due diligence and verification",
  "Business and technical evaluation",
  "Agreement preparation",
  "Authorised approval",
  "Partner onboarding",
  "Active collaboration",
  "Performance review or closure",
];

export default function PartnershipManagementPage() {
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
            SUPER ADMINISTRATION / PARTNERSHIP MANAGEMENT
          </div>

          <h1>Partnership Management Centre</h1>

          <p>
            The central administrative workspace for
            organising strategic partnerships, corporate
            relationships, partner applications,
            agreements, collaborative projects and
            institutional engagement across VANTAGE X
            GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Partnership administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Centralised partnership governance</strong>

            <p>
              This department is designed to provide a
              structured administrative environment for
              partnership operations. Its management
              sections are currently preliminary
              workspaces. Live partner records,
              agreements, financial information and
              communications have not yet been connected.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PARTNERSHIP OPERATIONS
              </span>

              <h2>Partnership administration departments</h2>

              <p>
                Access the major operational areas of the
                Partnership Management Centre.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {partnershipDepartments.map((department) => {
              const Icon = department.icon;

              return (
                <Link
                  href={department.href}
                  className="management-card management-card-link"
                  key={department.number}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <span className="workspace-kicker">
                    {department.category}
                  </span>

                  <h3>{department.title}</h3>

                  <p>{department.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Integration pending</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PARTNERSHIP ECOSYSTEM
              </span>

              <h2>Partnership categories</h2>

              <p>
                A proposed classification framework for
                different types of business relationships.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {partnershipTypes.map((type) => {
              const Icon = type.icon;

              return (
                <article
                  className="management-card"
                  key={type.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{type.title}</h3>

                  <p>{type.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PARTNERSHIP LIFECYCLE
              </span>

              <h2>Proposed partnership process</h2>

              <p>
                A structured lifecycle for managing
                partnership relationships from initial
                enquiry through active collaboration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedStages.map((stage, index) => (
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
                CORPORATE GOVERNANCE
              </span>

              <h2>Partnership management standards</h2>

              <p>
                Principles intended to support transparent,
                responsible and accountable business
                relationships.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {partnershipPrinciples.map((principle) => (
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
          <Handshake size={34} />

          <h2>Partnership systems awaiting integration</h2>

          <p>
            No live partnership database, agreement
            management service, financial integration,
            communication provider or partner activity
            tracking system is connected to this
            department yet. These workspaces establish
            the proposed administrative structure without
            modifying existing systems or records.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified partnership integrations.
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
