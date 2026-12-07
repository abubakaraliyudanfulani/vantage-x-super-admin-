
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  FileText,
  Flag,
  MessageCircle,
  MessagesSquare,
  Pin,
  ShieldAlert,
  ShieldCheck,
  Users,
  Video,
} from "lucide-react";

const communityAreas = [
  {
    title: "Community Members",
    description:
      "Oversee member profiles, usernames, account status and community membership records.",
    icon: Users,
  },
  {
    title: "Posts & Publications",
    description:
      "Provide administrative oversight of community posts, images, videos and publications.",
    icon: FileText,
  },
  {
    title: "Discussions & Comments",
    description:
      "Monitor discussions, comments, replies and conversations across the community.",
    icon: MessagesSquare,
  },
  {
    title: "Content Moderation",
    description:
      "Review reported content and coordinate appropriate moderation decisions.",
    icon: ShieldAlert,
  },
  {
    title: "Reports & Complaints",
    description:
      "Review member reports, content complaints and submitted community concerns.",
    icon: Flag,
  },
  {
    title: "Official Announcements",
    description:
      "Prepare and manage official VANTAGE X Community announcements and updates.",
    icon: Bell,
  },
  {
    title: "Pinned Discussions",
    description:
      "Organise important discussions, featured topics and approved community notices.",
    icon: Pin,
  },
  {
    title: "Videos & Media",
    description:
      "Oversee community video and media administration through authorised workflows.",
    icon: Video,
  },
  {
    title: "Reactions & Engagement",
    description:
      "Prepare engagement monitoring for reactions, likes and other community interactions.",
    icon: MessageCircle,
  },
];

const moderationPrinciples = [
  "Community rules must be applied consistently and fairly.",
  "Reported content must be reviewed before moderation decisions.",
  "Account restrictions must require appropriate administrator permissions.",
  "Important moderation actions must be recorded in the audit history.",
];

export default function CommunityManagementPage() {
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
          VANTAGE X COMMUNITY MANAGEMENT
        </div>

        <h1>Community Governance & Digital Engagement</h1>

        <p>
          A central administrative environment for overseeing community
          members, publications, discussions, comments, videos, official
          announcements, reports and content moderation across VANTAGE X
          COMMUNITY.
        </p>

        <div className="workspace-hero-tags">
          <span>
            <Users size={15} />
            Member administration
          </span>
          <span>
            <ShieldCheck size={15} />
            Community protection
          </span>
          <span>
            <CheckCircle2 size={15} />
            Responsible moderation
          </span>
        </div>
      </section>

      <section className="workspace-section">
        <div className="workspace-section-heading">
          <div>
            <span className="workspace-eyebrow">
              COMMUNITY ADMINISTRATION DEPARTMENTS
            </span>
            <h2>Community Management Centre</h2>
            <p>
              A structured overview of the administrative functions required
              to manage a professional, secure and engaging digital community.
            </p>
          </div>
        </div>

        <div className="workspace-grid">
          {communityAreas.map((area) => {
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
          <ShieldCheck size={25} />
        </div>

        <div>
          <span className="workspace-eyebrow">
            COMMUNITY SAFETY & GOVERNANCE
          </span>

          <h2>A Safe, Respectful & Accountable Community</h2>

          <p>
            The Community Management Centre is designed to support responsible
            moderation, member protection and transparent administration.
            Existing community accounts, posts and records will not be changed
            by creating this workspace. Live management will require verified
            integrations and authorised access.
          </p>

          <ul>
            {moderationPrinciples.map((principle) => (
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
