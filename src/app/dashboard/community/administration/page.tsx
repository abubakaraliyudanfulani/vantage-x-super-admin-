
import Link from "next/link";
import {
  ArrowLeft,
  Settings,
  Globe,
  Users,
  ShieldCheck,
  ClipboardList,
  FileText,
  Bell,
  Megaphone,
  Layers,
  MessageCircle,
  Video,
  Database,
  LockKeyhole,
  History,
  Clock3,
  CheckCircle2,
  Activity,
  Workflow,
  CalendarDays,
  Search,
  Building2,
  Gauge,
} from "lucide-react";


  {
    title: "Member Administration",
    description:
      "View registered members and access the authorised Community member directory.",
    icon: Users,
    href: "/dashboard/community/members",
    status: "Connected",
  },

    title: "Community Overview",
    description:
      "Organise central information about the Community platform, its operational structure and administration.",
    icon: Globe,
  },
  {
    title: "Community Categories",
    description:
      "Structure proposed interest categories, educational topics and community discussion areas.",
    icon: Layers,
  },
  {
    title: "Member Administration",
    description:
      "Coordinate authorised member administration and account governance.",
    icon: Users,
  },
  {
    title: "Platform Policies",
    description:
      "Organise community guidelines, publishing policies and administrative standards.",
    icon: ShieldCheck,
  },
  {
    title: "Official Announcements",
    description:
      "Plan approved company announcements, platform updates and community notices.",
    icon: Megaphone,
  },
  {
    title: "Community Events",
    description:
      "Organise proposed community events, educational programmes and engagement activities.",
    icon: CalendarDays,
  },
  {
    title: "Communication Operations",
    description:
      "Coordinate official communication procedures and community-wide notices.",
    icon: MessageCircle,
  },
  {
    title: "Content Administration",
    description:
      "Oversee administrative procedures for community posts, videos and media.",
    icon: Video,
  },
  {
    title: "Operational Workflows",
    description:
      "Structure administrative tasks, review processes and operational responsibilities.",
    icon: Workflow,
  },
  {
    title: "Administrative Records",
    description:
      "Organise platform administration records, documentation and operational history.",
    icon: FileText,
  },
  {
    title: "Platform Monitoring",
    description:
      "Structure authorised operational monitoring and system oversight.",
    icon: Activity,
  },
  {
    title: "Administrative Configuration",
    description:
      "Organise proposed operational preferences and administration requirements.",
    icon: Settings,
  },
];

const operationalPrinciples = [
  {
    title: "Centralised Governance",
    description:
      "Maintain a clear administrative structure with defined responsibilities and permissions.",
  },
  {
    title: "Member Respect",
    description:
      "Promote a welcoming environment that respects member privacy and participation.",
  },
  {
    title: "Professional Communication",
    description:
      "Ensure official announcements and platform communications follow approved procedures.",
  },
  {
    title: "Responsible Publishing",
    description:
      "Encourage useful, educational, professional and constructive community content.",
  },
  {
    title: "Operational Accountability",
    description:
      "Ensure significant administrative decisions are authorised and traceable.",
  },
  {
    title: "Continuous Development",
    description:
      "Support the responsible growth and improvement of the Community platform.",
  },
];

const administrationControls = [
  {
    title: "Administrative Approval",
    description:
      "Proposed approval requirements for significant operational changes.",
    icon: CheckCircle2,
  },
  {
    title: "Policy Documentation",
    description:
      "Maintain organised references to approved community policies.",
    icon: FileText,
  },
  {
    title: "Operational Search",
    description:
      "Support authorised discovery of administrative records.",
    icon: Search,
  },
  {
    title: "Change History",
    description:
      "Preserve a record of authorised administrative changes.",
    icon: History,
  },
  {
    title: "Access Protection",
    description:
      "Restrict administrative functions according to assigned permissions.",
    icon: LockKeyhole,
  },
  {
    title: "Operational Reporting",
    description:
      "Prepare reports using verified and authorised platform information.",
    icon: Gauge,
  },
];

export default function CommunityAdministrationPage() {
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
            COMMUNITY MANAGEMENT / PLATFORM OPERATIONS
          </div>

          <h1>Community Administration</h1>

          <p>
            The central operational administration
            workspace for VANTAGE X COMMUNITY. It provides
            a proposed framework for platform governance,
            community categories, official announcements,
            operational workflows, administration records
            and coordinated platform oversight.
          </p>

          <div className="workspace-status">
            <span />
            Community operations — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Preserving the independent Community platform</strong>

            <p>
              This administration workspace is designed
              to provide authorised oversight without
              replacing the existing Community application,
              authentication, database or media services.
              No live platform settings or existing records
              are modified by this page.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                OPERATIONAL DEPARTMENTS
              </span>

              <h2>Community administration areas</h2>

              <p>
                Twelve proposed areas for coordinated
                Community platform administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {administrationAreas.map((area) => {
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

                  
{"href" in area ? (
  <Link
    href={area.href}
    className="card-bottom"
    style={{
      color: "#c5a36a",
      textDecoration: "none",
      fontWeight: 600,
    }}
  >
    <span>Open Member Management →</span>
  </Link>
) : (
  <div className="card-bottom">
    <span className="pending-dot" />
    <span>Integration pending</span>
  </div>
)}
                  
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ADMINISTRATIVE GOVERNANCE
              </span>

              <h2>Community operational principles</h2>

              <p>
                Standards guiding the administration
                and long-term development of the platform.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {operationalPrinciples.map((principle) => (
              <article
                className="management-card"
                key={principle.title}
              >
                <div className="area-icon">
                  <ShieldCheck size={22} />
                </div>

                <h3>{principle.title}</h3>

                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ADMINISTRATIVE CONTROLS
              </span>

              <h2>Planned operational controls</h2>

              <p>
                Proposed controls for accountable
                Community administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {administrationControls.map((control) => {
              const Icon = control.icon;

              return (
                <article
                  className="management-card"
                  key={control.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{control.title}</h3>

                  <p>{control.description}</p>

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
                PLATFORM SCOPE
              </span>

              <h2>Community operational coverage</h2>

              <p>
                The administration framework is intended
                to coordinate these major operational areas.
              </p>
            </div>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <Users size={18} />
              <div>
                <strong>Community participation</strong>
                <p>
                  Membership administration, participation
                  standards and community classifications.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Video size={18} />
              <div>
                <strong>Content operations</strong>
                <p>
                  Publishing standards, media governance
                  and content administration procedures.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Bell size={18} />
              <div>
                <strong>Official communication</strong>
                <p>
                  Announcements, platform notices and
                  approved community communications.
                </p>
              </div>
            </div>

            <div className="information-row">
              <ClipboardList size={18} />
              <div>
                <strong>Administrative workflows</strong>
                <p>
                  Reviews, approvals, operational records
                  and documented responsibilities.
                </p>
              </div>
            </div>

            <div className="information-row">
              <LockKeyhole size={18} />
              <div>
                <strong>Security and accountability</strong>
                <p>
                  Role-based access, administrative controls
                  and traceable operational decisions.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Building2 size={18} />
              <div>
                <strong>Corporate coordination</strong>
                <p>
                  Alignment between Community operations
                  and the wider VANTAGE X ecosystem.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live administration integration</h2>

          <p>
            Community category management, announcements,
            events, operational workflows, policy updates
            and platform settings are not yet connected
            to live Community services. Future integrations
            must be authorised, documented and tested
            without disrupting existing platform operations.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified operational integration.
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
