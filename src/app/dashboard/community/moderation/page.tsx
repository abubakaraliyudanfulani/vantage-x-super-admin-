
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  ShieldAlert,
  Flag,
  FileText,
  Video,
  Image as ImageIcon,
  MessageCircle,
  Search,
  ClipboardCheck,
  Clock3,
  CheckCircle2,
  History,
  LockKeyhole,
  AlertTriangle,
  Eye,
  Users,
  Database,
  Scale,
  Gavel,
  Filter,
  Archive,
  Activity,
  Fingerprint,
  ChevronRight,
  CircleDot,
  Shield,
} from "lucide-react";

const departments = [
  {
    title: "Post Moderation",
    description: "Review text publications and reported community posts.",
    icon: FileText,
    color: "gold",
  },
  {
    title: "Video Moderation",
    description: "Oversee video publications and reported media.",
    icon: Video,
    color: "blue",
  },
  {
    title: "Image Moderation",
    description: "Review photographs, graphics and visual content.",
    icon: ImageIcon,
    color: "purple",
  },
  {
    title: "Comment Moderation",
    description: "Monitor discussions, comments and reported interactions.",
    icon: MessageCircle,
    color: "green",
  },
  {
    title: "Member Reports",
    description: "Organise reports and community safety concerns.",
    icon: Flag,
    color: "red",
  },
  {
    title: "Policy Enforcement",
    description: "Coordinate authorised decisions and policy compliance.",
    icon: Gavel,
    color: "gold",
  },
];

const categories = [
  ["Harassment and Abuse", "Targeted harassment, intimidation and abusive conduct."],
  ["Spam and Misleading Content", "Repetitive, deceptive or misleading publications."],
  ["Impersonation", "Misleading identities and unauthorised representation."],
  ["Privacy Violations", "Exposure of confidential or personal information."],
  ["Intellectual Property", "Potential copyright and ownership concerns."],
  ["Other Policy Concerns", "Additional matters requiring authorised review."],
];

const stages = [
  ["Report Submitted", "A report or safety concern is received."],
  ["Initial Assessment", "The report is checked and classified."],
  ["Under Investigation", "An authorised reviewer examines the evidence."],
  ["Decision Review", "The proposed outcome is assessed."],
  ["Decision Recorded", "The authorised decision is documented."],
  ["Case Closed", "The case is concluded and appropriately archived."],
];

const safeguards = [
  {
    title: "Fair Review",
    description: "Reports are assessed objectively. A report alone is not proof of wrongdoing.",
    icon: Scale,
  },
  {
    title: "Privacy Protection",
    description: "Sensitive member and case information remains restricted.",
    icon: LockKeyhole,
  },
  {
    title: "Accountability",
    description: "Significant decisions should have documented reasons.",
    icon: ClipboardCheck,
  },
  {
    title: "Evidence Preservation",
    description: "Relevant information should be preserved under approved policies.",
    icon: Archive,
  },
];

const tools = [
  ["Moderation Queue", "Organised review of incoming cases.", ClipboardCheck],
  ["Report Search", "Find and review moderation records.", Search],
  ["Evidence Review", "Examine relevant content and case information.", Eye],
  ["Decision Records", "Document authorised moderation outcomes.", Scale],
  ["Case History", "Maintain a traceable record of decisions.", History],
  ["Policy Controls", "Reference approved community standards.", ShieldCheck],
];

export default function CommunityModerationPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container moderation-page">

        <Link href="/dashboard/community" className="workspace-back">
          <ArrowLeft size={17} />
          Back to Community Management
        </Link>

        <section className="moderation-hero">
          <div className="moderation-hero-content">
            <div className="moderation-eyebrow">
              <ShieldCheck size={15} />
              VANTAGE X COMMUNITY / TRUST & SAFETY
            </div>

            <h1>Content Moderation Centre</h1>

            <p>
              Protecting the quality, integrity and safety of
              VANTAGE X COMMUNITY through responsible content
              oversight, transparent review procedures and
              accountable administrative governance.
            </p>

            <div className="moderation-hero-status">
              <span className="moderation-live-dot" />
              Moderation workspace
              <span className="moderation-status-divider" />
              <span>Integration pending</span>
            </div>
          </div>

          <div className="moderation-hero-symbol">
            <div className="moderation-shield-ring">
              <ShieldCheck size={76} strokeWidth={1.1} />
            </div>
            <span>TRUST · SAFETY · INTEGRITY</span>
          </div>

          <div className="moderation-hero-decoration" />
        </section>

        <section className="moderation-notice">
          <div className="moderation-notice-icon">
            <ShieldAlert size={23} />
          </div>
          <div>
            <strong>Responsible moderation and member protection</strong>
            <p>
              Every report deserves appropriate assessment.
              Decisions should follow documented policies,
              relevant evidence and authorised procedures.
              This workspace is currently a design interface;
              it does not yet perform live moderation actions.
            </p>
          </div>
        </section>

        <section className="moderation-overview">
          <div className="moderation-section-heading">
            <div>
              <span className="moderation-kicker">CONTROL CENTRE</span>
              <h2>Moderation overview</h2>
              <p>Central areas for managing Community trust and safety.</p>
            </div>
            <div className="moderation-section-mark">
              <Fingerprint size={25} />
            </div>
          </div>

          <div className="moderation-overview-grid">
            <article className="moderation-overview-card">
              <div className="moderation-overview-icon">
                <Flag size={21} />
              </div>
              <span>REPORT MANAGEMENT</span>
              <strong>Member Reports</strong>
              <small>Reporting system integration pending</small>
            </article>

            <article className="moderation-overview-card">
              <div className="moderation-overview-icon">
                <FileText size={21} />
              </div>
              <span>CONTENT OVERSIGHT</span>
              <strong>Content Review</strong>
              <small>Content review integration pending</small>
            </article>

            <article className="moderation-overview-card">
              <div className="moderation-overview-icon">
                <History size={21} />
              </div>
              <span>ADMINISTRATIVE HISTORY</span>
              <strong>Case Records</strong>
              <small>Audit integration pending</small>
            </article>

            <article className="moderation-overview-card">
              <div className="moderation-overview-icon">
                <ShieldCheck size={21} />
              </div>
              <span>PLATFORM PROTECTION</span>
              <strong>Safety Governance</strong>
              <small>Policy framework proposed</small>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="moderation-section-heading">
            <div>
              <span className="moderation-kicker">OPERATIONAL DEPARTMENTS</span>
              <h2>Moderation management</h2>
              <p>Dedicated areas for different forms of community content.</p>
            </div>
            <span className="moderation-count">06 DEPARTMENTS</span>
          </div>

          <div className="moderation-department-grid">
            {departments.map((department) => {
              const Icon = department.icon;

              return (
                <article className="moderation-department-card" key={department.title}>
                  <div className={`moderation-department-icon ${department.color}`}>
                    <Icon size={23} />
                  </div>

                  <div className="moderation-department-content">
                    <h3>{department.title}</h3>
                    <p>{department.description}</p>
                  </div>

                  <div className="moderation-card-footer">
                    <span className="moderation-pending">
                      <CircleDot size={12} />
                      Integration pending
                    </span>
                    <ChevronRight size={17} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="moderation-section-heading">
            <div>
              <span className="moderation-kicker">REPORT CLASSIFICATION</span>
              <h2>Types of community reports</h2>
              <p>Categories proposed for consistent report classification.</p>
            </div>
            <Flag size={25} className="moderation-heading-icon" />
          </div>

          <div className="moderation-category-grid">
            {categories.map(([title, description], index) => (
              <article className="moderation-category-card" key={title}>
                <span className="moderation-category-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="moderation-section-heading">
            <div>
              <span className="moderation-kicker">CASE MANAGEMENT</span>
              <h2>Moderation review process</h2>
              <p>A proposed workflow for consistent case handling.</p>
            </div>
            <Activity size={25} className="moderation-heading-icon" />
          </div>

          <div className="moderation-timeline">
            {stages.map(([title, description], index) => (
              <div className="moderation-timeline-item" key={title}>
                <div className="moderation-timeline-marker">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="moderation-timeline-content">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                {index < stages.length - 1 && (
                  <div className="moderation-timeline-line" />
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="moderation-section-heading">
            <div>
              <span className="moderation-kicker">ADMINISTRATIVE TOOLS</span>
              <h2>Moderation resources</h2>
              <p>Tools planned for the authorised moderation team.</p>
            </div>
          </div>

          <div className="moderation-tools-grid">
            {tools.map(([title, description, Icon]) => (
              <article className="moderation-tool-card" key={title as string}>
                <div className="moderation-tool-icon">
                  <Icon size={21} />
                </div>
                <div>
                  <h3>{title as string}</h3>
                  <p>{description as string}</p>
                </div>
                <span>Planned</span>
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="moderation-section-heading">
            <div>
              <span className="moderation-kicker">TRUST & SAFETY GOVERNANCE</span>
              <h2>Our moderation safeguards</h2>
              <p>Principles guiding a fair and secure community environment.</p>
            </div>
          </div>

          <div className="moderation-safeguard-grid">
            {safeguards.map((item) => {
              const Icon = item.icon;

              return (
                <article className="moderation-safeguard-card" key={item.title}>
                  <Icon size={23} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="moderation-integration-panel">
          <div className="moderation-integration-icon">
            <Database size={29} />
          </div>
          <div>
            <span className="moderation-kicker">SYSTEM INTEGRATION</span>
            <h2>Moderation services are not connected yet</h2>
            <p>
              Live report queues, content review, enforcement actions,
              case records and appeals will be connected after the
              required database structures, permissions and audit
              safeguards have been verified.
            </p>
            <div className="moderation-integration-status">
              <Clock3 size={15} />
              Awaiting implementation
            </div>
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
