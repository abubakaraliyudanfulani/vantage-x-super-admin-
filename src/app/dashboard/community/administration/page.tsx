
import Link from "next/link";
import {
  ArrowLeft,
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
  Activity,
  Workflow,
  CalendarDays,
  Search,
  Building2,
  Gauge,
  Settings,
  Clock3,
  CheckCircle2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type AdministrationArea = {
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
};

const administrationAreas: AdministrationArea[] = [
  {
    title: "Member Administration",
    description: "View registered Community members and access individual member records.",
    icon: Users,
    href: "/dashboard/community/members",
  },
  {
    title: "Community Overview",
    description: "Coordinate the structure, development and administration of the platform.",
    icon: Globe,
  },
  {
    title: "Community Categories",
    description: "Organise educational, professional, creative and interest-based categories.",
    icon: Layers,
  },
  {
    title: "Platform Policies",
    description: "Maintain community guidelines, publishing standards and administrative policies.",
    icon: ShieldCheck,
  },
  {
    title: "Official Announcements",
    description: "Coordinate company announcements, platform updates and official notices.",
    icon: Megaphone,
  },
  {
    title: "Community Events",
    description: "Plan educational programmes, community activities and future events.",
    icon: CalendarDays,
  },
  {
    title: "Communication Operations",
    description: "Organise official communication and community-wide notifications.",
    icon: MessageCircle,
  },
  {
    title: "Content Administration",
    description: "Coordinate procedures for posts, videos and other published media.",
    icon: Video,
  },
  {
    title: "Moderation Operations",
    description: "Establish responsible content review and community safety procedures.",
    icon: ClipboardList,
  },
  {
    title: "Operational Workflows",
    description: "Structure administrative tasks, reviews and approval processes.",
    icon: Workflow,
  },
  {
    title: "Administrative Records",
    description: "Organise documentation, reports and operational history.",
    icon: FileText,
  },
  {
    title: "Platform Configuration",
    description: "Plan authorised administrative preferences and platform settings.",
    icon: Settings,
  },
];

const principles = [
  {
    title: "Responsible Governance",
    description: "Administrative authority must follow defined responsibilities and permissions.",
    icon: ShieldCheck,
  },
  {
    title: "Member Protection",
    description: "Respect member privacy, account security and responsible participation.",
    icon: LockKeyhole,
  },
  {
    title: "Operational Accountability",
    description: "Important administrative decisions should be authorised and traceable.",
    icon: History,
  },
  {
    title: "Continuous Development",
    description: "Support sustainable growth and continuous platform improvement.",
    icon: Activity,
  },
];

const plannedControls = [
  { title: "Administrative Approval", icon: CheckCircle2 },
  { title: "Policy Documentation", icon: FileText },
  { title: "Operational Search", icon: Search },
  { title: "Activity History", icon: History },
  { title: "Access Protection", icon: LockKeyhole },
  { title: "Operational Reporting", icon: Gauge },
];

export default function CommunityAdministrationPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">

        <Link href="/dashboard/community" className="workspace-back">
          <ArrowLeft size={17} />
          Back to Community Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            VANTAGE X COMMUNITY / ADMINISTRATION CENTRE
          </div>

          <h1>Community Administration</h1>

          <p>
            A central workspace for coordinating Community
            governance, membership, content operations,
            communication, platform oversight and future
            administrative integrations.
          </p>

          <div className="workspace-status">
            <span />
            Administration framework
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={24} />
          <div>
            <strong>Independent Community platform protection</strong>
            <p>
              This workspace is part of the VANTAGE X Super
              Admin Centre. It does not replace the existing
              Community application, authentication, database
              or media services.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">ADMINISTRATION DIRECTORY</span>
              <h2>Platform administration areas</h2>
              <p>
                A structured overview of the major Community
                administration responsibilities.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {administrationAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <article className="management-card" key={area.title}>
                  <div className="area-icon">
                    <Icon size={23} />
                  </div>

                  <div className="workspace-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  {area.href ? (
                    <Link href={area.href} className="card-bottom">
                      <span>Open Member Directory →</span>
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
              <span className="workspace-kicker">GOVERNANCE FRAMEWORK</span>
              <h2>Our operational principles</h2>
              <p>
                Standards guiding the responsible administration
                of VANTAGE X COMMUNITY.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article className="management-card" key={principle.title}>
                  <div className="area-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">FUTURE CAPABILITIES</span>
              <h2>Planned administration controls</h2>
              <p>
                These capabilities require separate development
                and verified integration before operational use.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {plannedControls.map((control) => {
              const Icon = control.icon;

              return (
                <article className="management-card" key={control.title}>
                  <div className="area-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{control.title}</h3>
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
              <span className="workspace-kicker">PLATFORM COVERAGE</span>
              <h2>Administration responsibilities</h2>
            </div>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <Users size={20} />
              <div>
                <strong>Membership and participation</strong>
                <p>Member records, account governance and participation standards.</p>
              </div>
            </div>

            <div className="information-row">
              <Video size={20} />
              <div>
                <strong>Content and publishing</strong>
                <p>Posts, videos, publishing standards and media operations.</p>
              </div>
            </div>

            <div className="information-row">
              <Bell size={20} />
              <div>
                <strong>Communication and announcements</strong>
                <p>Official notices, platform updates and communication procedures.</p>
              </div>
            </div>

            <div className="information-row">
              <Database size={20} />
              <div>
                <strong>Records and information</strong>
                <p>Administrative documentation and authorised platform information.</p>
              </div>
            </div>

            <div className="information-row">
              <LockKeyhole size={20} />
              <div>
                <strong>Security and accountability</strong>
                <p>Permission-based access and traceable administrative decisions.</p>
              </div>
            </div>

            <div className="information-row">
              <Building2 size={20} />
              <div>
                <strong>Corporate coordination</strong>
                <p>Alignment with the wider VANTAGE X business ecosystem.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="workspace-empty">
          <Clock3 size={35} />

          <h2>Further integrations are pending</h2>

          <p>
            Member Directory access is available through the
            existing integration. Other administration areas
            remain planned capabilities and are not presented
            as live services. Future integrations will be
            developed and tested without disrupting the
            existing Community platform.
          </p>
        </section>

        <footer className="workspace-footer">
          <span>VANTAGE X GROUP LTD — Estates &amp; Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </footer>

      </div>
    </main>
  );
}
