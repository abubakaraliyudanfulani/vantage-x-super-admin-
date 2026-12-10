import Link from "next/link";
import {
  ArrowLeft,
  Clock3,
  Users,
  UserCheck,
  ShieldCheck,
  MessageCircle,
  Video,
  Image,
  FileText,
  Flag,
  Bell,
  BarChart3,
  Settings,
  Activity,
  Database,
  LockKeyhole,
  Globe,
  Heart,
  Radio,
  ClipboardList,
  Search,
  Megaphone,
  BriefcaseBusiness,
  Eye,
  History,
  Layers,
} from "lucide-react";

const communityDepartments = [
  {
    number: "01",
    title: "Member Management",
    category: "COMMUNITY ACCOUNTS",
    description:
      "Oversee community member records, account classifications, profile information and authorised membership administration.",
    icon: Users,
    href: "/dashboard/community/members",
  },
  {
    number: "02",
    title: "Creator Management",
    category: "CREATOR ECOSYSTEM",
    description:
      "Organise creator accounts, creator verification, creator classifications and approved creator programmes.",
    icon: Video,
    href: "/dashboard/community/creators",
  },
  {
    number: "03",
    title: "Content Management",
    category: "CONTENT OPERATIONS",
    description:
      "Structure oversight of community posts, videos, images, educational content and other published material.",
    icon: FileText,
    href: "/dashboard/community/content",
  },
  {
    number: "04",
    title: "Content Moderation",
    category: "COMMUNITY SAFETY",
    description:
      "Review reported content, moderation cases, policy violations and authorised moderation decisions.",
    icon: ShieldCheck,
    href: "/dashboard/community/moderation",
  },
  {
    number: "05",
    title: "Reports & Complaints",
    category: "TRUST AND SAFETY",
    description:
      "Organise member reports, complaints, investigation records and resolution workflows.",
    icon: Flag,
    href: "/dashboard/community/reports",
  },
  {
    number: "06",
    title: "Community Administration",
    category: "PLATFORM OPERATIONS",
    description:
      "Manage proposed community categories, platform activities, announcements and administrative operations.",
    icon: Settings,
    href: "/dashboard/community/administration",
  },
  {
    number: "07",
    title: "Member Engagement",
    category: "COMMUNITY INTERACTION",
    description:
      "Monitor the structure of likes, comments, reactions, sharing and other community engagement activities.",
    icon: Heart,
    href: "/dashboard/community/engagement",
  },
  {
    number: "08",
    title: "Notifications & Communication",
    category: "COMMUNICATION",
    description:
      "Organise platform notifications, official announcements and community communication policies.",
    icon: Bell,
    href: "/dashboard/community/communications",
  },
  {
    number: "09",
    title: "Community Analytics",
    category: "BUSINESS INTELLIGENCE",
    description:
      "Structure reporting for membership growth, content activity, engagement and platform performance.",
    icon: BarChart3,
    href: "/dashboard/community/analytics",
  },
  {
    number: "10",
    title: "Security & Permissions",
    category: "PLATFORM SECURITY",
    description:
      "Oversee proposed community administrator roles, permissions, account protection and security policies.",
    icon: LockKeyhole,
    href: "/dashboard/community/security",
  },
  {
    number: "11",
    title: "Activity Monitoring",
    category: "AUDIT AND OVERSIGHT",
    description:
      "Organise administrative activity records, platform events and authorised operational monitoring.",
    icon: Activity,
    href: "/dashboard/community/activity",
  },
  {
    number: "12",
    title: "Community Configuration",
    category: "SYSTEM CONFIGURATION",
    description:
      "Structure community settings, content policies, platform preferences and integration requirements.",
    icon: Layers,
    href: "/dashboard/community/configuration",
  },
];

const communityPrinciples = [
  {
    title: "Open Community",
    description:
      "A welcoming digital environment for people with different interests, backgrounds and professional ambitions.",
    icon: Globe,
  },
  {
    title: "Responsible Content",
    description:
      "A structured environment that encourages educational, creative, professional and constructive content.",
    icon: FileText,
  },
  {
    title: "Member Protection",
    description:
      "Respect for privacy, account security, responsible moderation and member safety.",
    icon: ShieldCheck,
  },
  {
    title: "Creator Development",
    description:
      "An ecosystem that supports creativity, useful information and opportunities for content creators.",
    icon: Video,
  },
  {
    title: "Meaningful Engagement",
    description:
      "Encourage useful conversations, knowledge sharing and positive community participation.",
    icon: MessageCircle,
  },
  {
    title: "Continuous Improvement",
    description:
      "Use verified information and responsible administration to improve the community experience.",
    icon: Activity,
  },
];

export default function CommunityManagementPage() {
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
            VANTAGE X SUPER ADMIN / COMMUNITY MANAGEMENT
          </div>

          <h1>VANTAGE X COMMUNITY</h1>

          <p>
            The central administration department for
            overseeing the VANTAGE X Community ecosystem.
            This workspace is designed to support member
            administration, creators, content operations,
            moderation, community engagement, platform
            security, analytics and operational governance.
          </p>

          <div className="workspace-status">
            <span />
            Community platform administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Independent platform with centralised oversight</strong>

            <p>
              VANTAGE X COMMUNITY remains a separate platform
              with its own application, authentication,
              database and media infrastructure. This
              Super Admin workspace is intended to provide
              authorised oversight through secure,
              verified integrations. Existing Community
              services and records must remain preserved.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMMUNITY COMMAND STRUCTURE
              </span>

              <h2>Community administration departments</h2>

              <p>
                Twelve proposed operational departments
                for managing the VANTAGE X Community ecosystem.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {communityDepartments.map((department) => {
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
                COMMUNITY IDENTITY
              </span>

              <h2>The VANTAGE X Community vision</h2>

              <p>
                A professional and inclusive digital
                environment built around connection,
                knowledge, creativity and opportunity.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {communityPrinciples.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  className="management-card"
                  key={principle.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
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
              <span className="workspace-kicker">
                PLATFORM SCOPE
              </span>

              <h2>Community ecosystem coverage</h2>

              <p>
                The administration framework is intended
                to cover the following areas as the
                platform develops.
              </p>
            </div>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <Users size={18} />
              <div>
                <strong>Members and identities</strong>
                <p>
                  Community accounts, member profiles,
                  identity relationships and membership roles.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Video size={18} />
              <div>
                <strong>Content and creators</strong>
                <p>
                  Videos, images, posts, creator profiles,
                  publishing and content administration.
                </p>
              </div>
            </div>

            <div className="information-row">
              <ShieldCheck size={18} />
              <div>
                <strong>Trust and safety</strong>
                <p>
                  Moderation, reports, complaints,
                  investigations and community protection.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Heart size={18} />
              <div>
                <strong>Community engagement</strong>
                <p>
                  Likes, comments, reactions, sharing,
                  discussions and member participation.
                </p>
              </div>
            </div>

            <div className="information-row">
              <BarChart3 size={18} />
              <div>
                <strong>Analytics and intelligence</strong>
                <p>
                  Verified activity, growth indicators,
                  performance reports and operational insights.
                </p>
              </div>
            </div>

            <div className="information-row">
              <LockKeyhole size={18} />
              <div>
                <strong>Security and governance</strong>
                <p>
                  Administrator access, permissions,
                  security events and audit records.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>Community integration pending</h2>

          <p>
            The Community department currently provides
            its administrative structure and navigation.
            It does not yet retrieve live member records,
            moderate actual posts, access media files,
            send notifications or modify Community
            platform settings. Each operational capability
            must be connected through verified and
            authorised integrations.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting secure Community platform integration.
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
