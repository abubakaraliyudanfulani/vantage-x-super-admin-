
import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  Video,
  Image,
  Layers,
  ClipboardList,
  ShieldCheck,
  Search,
  Filter,
  Eye,
  Clock3,
  CheckCircle2,
  History,
  Database,
  MessageCircle,
  Flag,
  Archive,
  Globe,
  LockKeyhole,
  Users,
  Activity,
  BookOpen,
  Megaphone,
} from "lucide-react";

const contentCategories = [
  {
    title: "Text Posts",
    description:
      "Written posts, discussions, announcements and informative community updates.",
    icon: FileText,
  },
  {
    title: "Short-Form Videos",
    description:
      "Short videos and vertical content shared through the Community video experience.",
    icon: Video,
  },
  {
    title: "Images and Photography",
    description:
      "Photographs, graphics, visual posts and other image-based content.",
    icon: Image,
  },
  {
    title: "Educational Content",
    description:
      "Learning resources, tutorials, knowledge-sharing materials and educational discussions.",
    icon: BookOpen,
  },
  {
    title: "Business Content",
    description:
      "Entrepreneurship, business development, investment education and professional information.",
    icon: Globe,
  },
  {
    title: "Announcements",
    description:
      "Official community announcements, platform updates and approved public notices.",
    icon: Megaphone,
  },
];

const contentStatuses = [
  {
    title: "Draft",
    description:
      "Content saved before submission or publication.",
  },
  {
    title: "Submitted",
    description:
      "Content submitted for any applicable review process.",
  },
  {
    title: "Under Review",
    description:
      "Content undergoing an authorised moderation or editorial review.",
  },
  {
    title: "Published",
    description:
      "Content available according to its publication and audience settings.",
  },
  {
    title: "Restricted",
    description:
      "Content subject to an authorised visibility or distribution restriction.",
  },
  {
    title: "Archived",
    description:
      "Content retained in accordance with applicable retention policies.",
  },
];

const contentRecordFields = [
  "Content ID",
  "Author or creator account reference",
  "Content category",
  "Content format",
  "Publication date",
  "Content description",
  "Media storage reference",
  "Audience and visibility settings",
  "Content review status",
  "Moderation decision reference",
  "Community policy classification",
  "Publication status",
  "Content revision history",
  "Archive or retention reference",
];

const contentTools = [
  {
    title: "Content Directory",
    description:
      "Organise content records by format, category, creator and publication status.",
    icon: Layers,
  },
  {
    title: "Content Search",
    description:
      "Structure authorised content discovery and filtering.",
    icon: Search,
  },
  {
    title: "Review Management",
    description:
      "Organise submitted content requiring an authorised review.",
    icon: ClipboardList,
  },
  {
    title: "Visibility Oversight",
    description:
      "Review proposed audience and content visibility classifications.",
    icon: Eye,
  },
  {
    title: "Content History",
    description:
      "Maintain traceable content revision and administrative history.",
    icon: History,
  },
  {
    title: "Content Archiving",
    description:
      "Organise content retention and authorised archival procedures.",
    icon: Archive,
  },
];

const contentStandards = [
  "Respect content ownership and applicable intellectual property rights.",
  "Apply consistent community publishing and content policies.",
  "Protect private and restricted content from unauthorised access.",
  "Use authorised review procedures for content reported by members.",
  "Preserve relevant content records according to retention requirements.",
  "Ensure content restrictions are authorised and traceable.",
  "Protect media storage references and confidential metadata.",
  "Avoid altering creator content without a documented and authorised reason.",
  "Respect applicable legal and platform safety requirements.",
];

export default function CommunityContentPage() {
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
            COMMUNITY MANAGEMENT / CONTENT OPERATIONS
          </div>

          <h1>Community Content Management</h1>

          <p>
            A central administrative workspace designed
            to organise community posts, short-form videos,
            images, educational resources, business
            information, announcements, content review
            procedures and publication governance.
          </p>

          <div className="workspace-status">
            <span />
            Content administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Content ownership and responsible administration</strong>

            <p>
              Community content must be handled with
              respect for creator ownership, privacy,
              audience settings and platform policies.
              This workspace is a proposed administrative
              structure. It does not currently publish,
              edit, remove, restrict or retrieve actual
              Community content.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CONTENT CLASSIFICATION
              </span>

              <h2>Community content categories</h2>

              <p>
                Proposed categories for organising
                content across the platform.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {contentCategories.map((category) => {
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
                    <span>Proposed category</span>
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
                CONTENT LIFECYCLE
              </span>

              <h2>Publication status framework</h2>

              <p>
                Proposed content lifecycle classifications
                for future administrative oversight.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {contentStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileText size={18} />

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
                CONTENT RECORD STRUCTURE
              </span>

              <h2>Proposed content information</h2>

              <p>
                Record categories for future authorised
                content administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {contentRecordFields.map((field, index) => (
              <div
                className="information-row"
                key={field}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <ClipboardList size={17} />
                <span>{field}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ADMINISTRATIVE TOOLS
              </span>

              <h2>Planned content management tools</h2>

              <p>
                Future capabilities for authorised
                content oversight and administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {contentTools.map((tool) => {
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
                CONTENT GOVERNANCE
              </span>

              <h2>Content protection standards</h2>

              <p>
                Principles for maintaining a responsible
                and professionally managed content environment.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {contentStandards.map((standard) => (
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

          <h2>No live content records connected</h2>

          <p>
            Content search, media previews, publication
            administration, content review, visibility
            controls and archival operations are not yet
            connected to the Community database or media
            storage. Future implementation must respect
            existing platform permissions and content ownership.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified content integration.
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
