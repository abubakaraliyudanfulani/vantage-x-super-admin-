
import Link from "next/link";
import {
  ArrowLeft,
  Video,
  Users,
  UserCheck,
  BadgeCheck,
  Star,
  ShieldCheck,
  FileText,
  ClipboardList,
  History,
  Clock3,
  CheckCircle2,
  Search,
  Filter,
  BarChart3,
  TrendingUp,
  Award,
  Image,
  Globe,
  BriefcaseBusiness,
  Database,
  LockKeyhole,
  Activity,
} from "lucide-react";

const creatorCategories = [
  {
    title: "General Creators",
    description:
      "Community members who publish original posts, videos, images and other creative material.",
    icon: Video,
  },
  {
    title: "Educational Creators",
    description:
      "Creators who share educational information, tutorials, useful knowledge and learning resources.",
    icon: FileText,
  },
  {
    title: "Business Creators",
    description:
      "Creators who publish entrepreneurship, investment, business development and professional content.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Professional Creators",
    description:
      "Individuals sharing professional experience, industry knowledge and specialised information.",
    icon: Award,
  },
  {
    title: "Verified Creators",
    description:
      "Creators who have completed the applicable platform verification requirements.",
    icon: BadgeCheck,
  },
  {
    title: "Featured Creators",
    description:
      "Creators selected for approved platform features, campaigns or editorial recognition.",
    icon: Star,
  },
];

const creatorStatuses = [
  {
    title: "Registered",
    description:
      "A member who has entered the creator ecosystem.",
  },
  {
    title: "Under Review",
    description:
      "A creator profile awaiting administrative assessment.",
  },
  {
    title: "Verified",
    description:
      "A creator who has completed the applicable verification process.",
  },
  {
    title: "Active",
    description:
      "A creator permitted to participate according to platform policies.",
  },
  {
    title: "Restricted",
    description:
      "A creator subject to specific authorised limitations.",
  },
  {
    title: "Suspended",
    description:
      "A creator temporarily restricted following an authorised decision.",
  },
];

const creatorRecordFields = [
  "Creator account ID",
  "Linked community member ID",
  "Creator display name",
  "Unique username",
  "Creator category",
  "Profile and biography",
  "Verification status",
  "Creator account status",
  "Content publication references",
  "Content policy history",
  "Creator programme classification",
  "Public profile visibility preferences",
  "Administrative review history",
  "Creator registration date",
];

const creatorTools = [
  {
    title: "Creator Directory",
    description:
      "Organise creator profiles and authorised creator classifications.",
    icon: Users,
  },
  {
    title: "Creator Verification",
    description:
      "Structure identity and profile verification procedures.",
    icon: UserCheck,
  },
  {
    title: "Content Oversight",
    description:
      "Organise creator publishing records and applicable content policies.",
    icon: Video,
  },
  {
    title: "Creator Discovery",
    description:
      "Structure authorised creator discovery and classification tools.",
    icon: Search,
  },
  {
    title: "Creator Performance",
    description:
      "Prepare reporting structures for creator activity and verified engagement.",
    icon: BarChart3,
  },
  {
    title: "Creator Programmes",
    description:
      "Organise proposed creator initiatives, campaigns and recognition programmes.",
    icon: Award,
  },
];

const creatorStandards = [
  "Creator verification must follow documented and consistent requirements.",
  "Creator status changes must be authorised and traceable.",
  "Creators must be subject to the same applicable community content policies.",
  "Personal information must only be accessible to authorised administrators.",
  "Creator performance reports must use verified platform information.",
  "Creator recognition must follow transparent and fair criteria.",
  "Content ownership and intellectual property must be respected.",
  "Restrictions and suspensions must follow documented review procedures.",
  "Creator accounts must remain connected to the correct community identity.",
];

export default function CommunityCreatorsPage() {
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
            COMMUNITY MANAGEMENT / CREATOR ECOSYSTEM
          </div>

          <h1>Creator Management</h1>

          <p>
            A central administrative workspace designed
            to organise VANTAGE X Community creators,
            creator verification, publishing oversight,
            creator classifications, recognition programmes
            and future creator development initiatives.
          </p>

          <div className="workspace-status">
            <span />
            Creator administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Responsible creator administration</strong>

            <p>
              Creator management must respect member
              identity, content ownership, privacy and
              community policies. This workspace currently
              provides a proposed administrative structure.
              It does not create creator accounts, verify
              identities, publish content or modify actual
              creator records.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CREATOR CLASSIFICATION
              </span>

              <h2>Creator categories</h2>

              <p>
                Proposed classifications for different
                types of community content creators.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {creatorCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  className="management-card"
                  key={category.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Proposed classification</span>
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
                CREATOR ACCOUNT LIFECYCLE
              </span>

              <h2>Creator status framework</h2>

              <p>
                Proposed stages for creator administration
                and account oversight.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {creatorStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <UserCheck size={18} />

                <div>
                  <strong>{status.title}</strong>
                  <p>{status.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CREATOR RECORD STRUCTURE
              </span>

              <h2>Proposed creator information</h2>

              <p>
                Information categories for future
                authorised creator administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {creatorRecordFields.map((field, index) => (
              <div
                className="information-row"
                key={field}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileText size={17} />
                <span>{field}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CREATOR ADMINISTRATION
              </span>

              <h2>Planned creator management tools</h2>

              <p>
                Future capabilities for authorised
                creator ecosystem administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {creatorTools.map((tool) => {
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
                CREATOR GOVERNANCE
              </span>

              <h2>Creator protection standards</h2>

              <p>
                Principles for a fair, secure and
                professionally managed creator ecosystem.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {creatorStandards.map((standard) => (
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

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live creator records connected</h2>

          <p>
            Creator directories, verification,
            publishing oversight, creator programmes
            and performance reporting are not yet
            connected to the Community database.
            Future implementation must preserve existing
            creator and member identities and respect
            platform permissions.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified creator integration.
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
