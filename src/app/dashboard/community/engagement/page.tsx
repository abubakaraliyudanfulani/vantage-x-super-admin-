
import Link from "next/link";
import {
  ArrowLeft,
  Activity,
  Users,
  UserCheck,
  Heart,
  MessageCircle,
  Share2,
  Video,
  CalendarDays,
  TrendingUp,
  BarChart3,
  Target,
  Award,
  Clock3,
  CheckCircle2,
  ClipboardList,
  FileText,
  History,
  ShieldCheck,
  Database,
  Bell,
  Globe,
  Star,
  Handshake,
} from "lucide-react";

const engagementAreas = [
  {
    title: "Member Participation",
    description:
      "Organise participation indicators and understand how members engage with the Community.",
    icon: Users,
  },
  {
    title: "Likes and Reactions",
    description:
      "Structure engagement reporting for reactions and appreciation of community content.",
    icon: Heart,
  },
  {
    title: "Comments and Discussions",
    description:
      "Monitor discussion activity and encourage constructive conversations.",
    icon: MessageCircle,
  },
  {
    title: "Content Sharing",
    description:
      "Understand how community posts and useful information are shared.",
    icon: Share2,
  },
  {
    title: "Video Engagement",
    description:
      "Organise engagement indicators relating to video viewing and creator content.",
    icon: Video,
  },
  {
    title: "Community Events",
    description:
      "Plan participation in educational programmes, events and community activities.",
    icon: CalendarDays,
  },
  {
    title: "Member Retention",
    description:
      "Structure reporting on returning members and long-term community participation.",
    icon: UserCheck,
  },
  {
    title: "Creator Engagement",
    description:
      "Understand creator participation and audience interaction.",
    icon: Star,
  },
  {
    title: "Community Recognition",
    description:
      "Organise fair recognition programmes for meaningful contributions.",
    icon: Award,
  },
  {
    title: "Engagement Trends",
    description:
      "Structure reporting on participation patterns over selected periods.",
    icon: TrendingUp,
  },
  {
    title: "Community Campaigns",
    description:
      "Coordinate approved activities designed to encourage constructive participation.",
    icon: Target,
  },
  {
    title: "Global Participation",
    description:
      "Prepare for understanding participation across different communities and regions.",
    icon: Globe,
  },
];

const engagementMetrics = [
  {
    title: "Active Members",
    description:
      "Members participating during a defined reporting period.",
  },
  {
    title: "Returning Members",
    description:
      "Members who return and participate again over time.",
  },
  {
    title: "Content Interactions",
    description:
      "Recorded reactions, comments and other supported interactions.",
  },
  {
    title: "Discussion Activity",
    description:
      "Participation in comments, conversations and community discussions.",
  },
  {
    title: "Content Sharing",
    description:
      "Supported sharing activity across community content.",
  },
  {
    title: "Event Participation",
    description:
      "Member participation in approved community events and activities.",
  },
  {
    title: "Creator Engagement",
    description:
      "Audience interactions with creator publications and videos.",
  },
  {
    title: "Retention Trends",
    description:
      "Changes in returning-member participation over time.",
  },
];

const engagementTools = [
  {
    title: "Engagement Dashboard",
    description:
      "Present verified engagement indicators in one administrative view.",
    icon: BarChart3,
  },
  {
    title: "Participation Reports",
    description:
      "Organise reports on member participation and community activity.",
    icon: ClipboardList,
  },
  {
    title: "Recognition Programmes",
    description:
      "Structure transparent recognition for meaningful community contributions.",
    icon: Award,
  },
  {
    title: "Campaign Management",
    description:
      "Coordinate approved engagement campaigns and participation initiatives.",
    icon: Target,
  },
  {
    title: "Engagement History",
    description:
      "Maintain historical reporting for authorised engagement analysis.",
    icon: History,
  },
  {
    title: "Community Notifications",
    description:
      "Plan appropriate notices for approved activities and events.",
    icon: Bell,
  },
];

const engagementStandards = [
  "Respect member privacy and individual participation choices.",
  "Use verified platform information when preparing engagement reports.",
  "Do not misrepresent estimated engagement as actual activity.",
  "Avoid manipulative engagement practices and artificial interactions.",
  "Recognise meaningful contributions using fair and transparent criteria.",
  "Respect community guidelines and moderation decisions.",
  "Protect member information from unauthorised access.",
  "Maintain appropriate records of administrative engagement activities.",
];

export default function CommunityEngagementPage() {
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
            COMMUNITY MANAGEMENT / MEMBER PARTICIPATION
          </div>

          <h1>Community Member Engagement</h1>

          <p>
            A central framework for understanding and
            supporting participation across VANTAGE X
            COMMUNITY. Organise member interactions,
            creator engagement, discussions, community
            activities, recognition programmes and
            long-term participation reporting.
          </p>

          <div className="workspace-status">
            <span />
            Engagement analytics — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Meaningful participation, measured responsibly</strong>

            <p>
              Engagement reporting should reflect verified
              platform activity and respect member privacy.
              This page currently provides an administrative
              framework only. It does not retrieve live
              likes, comments, views, shares, member activity
              or engagement statistics.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ENGAGEMENT DEPARTMENTS
              </span>

              <h2>Member engagement areas</h2>

              <p>
                Twelve proposed areas for understanding
                and supporting community participation.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {engagementAreas.map((area) => {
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
                PERFORMANCE INDICATORS
              </span>

              <h2>Proposed engagement metrics</h2>

              <p>
                Indicators that may be calculated when
                verified Community data becomes available.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {engagementMetrics.map((metric, index) => (
              <article
                className="management-card"
                key={metric.title}
              >
                <div className="area-icon">
                  <Activity size={22} />
                </div>

                <h3>{metric.title}</h3>

                <p>{metric.description}</p>

                <div className="card-bottom">
                  <span className="pending-dot" />
                  <span>
                    {String(index + 1).padStart(2, "0")} — Awaiting data
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ADMINISTRATIVE TOOLS
              </span>

              <h2>Planned engagement tools</h2>

              <p>
                Future tools for organising engagement
                activities and reporting.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {engagementTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <article
                  className="management-card"
                  key={tool.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{tool.title}</h3>

                  <p>{tool.description}</p>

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
                ENGAGEMENT GOVERNANCE
              </span>

              <h2>Responsible engagement standards</h2>

              <p>
                Principles for protecting members while
                encouraging constructive participation.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {engagementStandards.map((standard) => (
              <div
                className="information-row"
                key={standard}
              >
                <ShieldCheck size={17} />
                <span>{standard}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMMUNITY DEVELOPMENT
              </span>

              <h2>Long-term engagement objectives</h2>

              <p>
                The intended direction of the engagement
                administration framework.
              </p>
            </div>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <Users size={18} />
              <div>
                <strong>Build an active community</strong>
                <p>
                  Encourage useful participation and
                  meaningful member connections.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Handshake size={18} />
              <div>
                <strong>Encourage collaboration</strong>
                <p>
                  Support constructive discussions,
                  knowledge sharing and opportunities.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Award size={18} />
              <div>
                <strong>Recognise valuable contributions</strong>
                <p>
                  Develop fair ways to recognise members
                  and creators who contribute positively.
                </p>
              </div>
            </div>

            <div className="information-row">
              <TrendingUp size={18} />
              <div>
                <strong>Support sustainable growth</strong>
                <p>
                  Use reliable reporting to understand
                  participation and improve the platform.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Clock3 size={18} />
              <div>
                <strong>Understand long-term participation</strong>
                <p>
                  Evaluate returning-member activity
                  across appropriate reporting periods.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live engagement data connected</h2>

          <p>
            Member activity, reactions, comments,
            content views, sharing, event participation
            and retention statistics are not currently
            connected. Future reporting must use verified
            data from authorised Community services and
            respect existing access controls.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified engagement integration.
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
