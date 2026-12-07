
import Link from "next/link";
import {
  ArrowLeft,
  Activity,
  Users,
  LogIn,
  UserPlus,
  BriefcaseBusiness,
  Handshake,
  MessageSquare,
  CreditCard,
  FileText,
  ShieldAlert,
  Settings,
  Clock3,
  Search,
  History,
  Globe2,
  ShieldCheck,
  Eye,
} from "lucide-react";

const activityAreas = [
  {
    title: "User Registration Activity",
    description:
      "Monitor registration events and account creation across connected VANTAGE X platforms.",
    icon: UserPlus,
  },
  {
    title: "Login & Session Activity",
    description:
      "Review authorised login events, session activity and relevant account access records.",
    icon: LogIn,
  },
  {
    title: "Investor Portal Activity",
    description:
      "Track investor application events, profile changes and authorised administrative actions.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Client Portal Activity",
    description:
      "Monitor client enquiries, service requests, account events and administrative interactions.",
    icon: Users,
  },
  {
    title: "Partnership Activity",
    description:
      "Review partnership applications, proposal updates, decisions and related activities.",
    icon: Handshake,
  },
  {
    title: "Community Activity",
    description:
      "Monitor authorised records of posts, comments, reports, moderation and account actions.",
    icon: MessageSquare,
  },
  {
    title: "Financial Activity",
    description:
      "Review recorded financial events, payment status changes and authorised transaction actions.",
    icon: CreditCard,
  },
  {
    title: "Document Activity",
    description:
      "Trace document uploads, downloads, verification events, access and administrative changes.",
    icon: FileText,
  },
  {
    title: "Security Events",
    description:
      "Review relevant security events, suspicious activity alerts and access-control incidents.",
    icon: ShieldAlert,
  },
  {
    title: "Administrator Activity",
    description:
      "Maintain accountability for important actions performed by authorised administrators.",
    icon: ShieldCheck,
  },
  {
    title: "Website Activity",
    description:
      "Prepare a central view of available website activity and visitor analytics integrations.",
    icon: Globe2,
  },
  {
    title: "System Configuration History",
    description:
      "Track important configuration changes, administrative updates and system events.",
    icon: Settings,
  },
];

const auditStandards = [
  "Record the action performed and its relevant outcome.",
  "Identify the responsible user or administrator where available.",
  "Record reliable timestamps and relevant source information.",
  "Protect audit records against unauthorised alteration or deletion.",
  "Restrict sensitive activity information to authorised administrators.",
  "Provide appropriate retention, review and investigation procedures.",
];

export default function ActivityPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          Back to Executive Dashboard
        </Link>

        <section className="workspace-hero">
          <div className="workspace-hero-icon">
            <Activity size={27} />
          </div>

          <p className="workspace-eyebrow">
            CENTRAL ADMINISTRATION / SYSTEM OVERSIGHT
          </p>

          <h1>Global Activity Monitoring</h1>

          <p className="workspace-description">
            A central monitoring environment designed to provide authorised
            executives with visibility into important activities, operational
            events, administrative actions and security-related records
            throughout the VANTAGE X ecosystem.
          </p>

          <div className="workspace-meta">
            <span>
              <Eye size={15} />
              Operational visibility
            </span>
            <span>
              <History size={15} />
              Audit accountability
            </span>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">CENTRALISED MONITORING</p>
              <h2>Activity monitoring departments</h2>
              <p>
                The planned monitoring areas for observing authorised
                operations across connected company platforms.
              </p>
            </div>
          </div>

          <div className="workspace-grid">
            {activityAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article className="workspace-card" key={area.title}>
                  <div className="workspace-card-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  <div className="workspace-card-footer">
                    <span>Integration required</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">AUDIT INVESTIGATION</p>
              <h2>Activity investigation capabilities</h2>
              <p>
                Future investigation tools for authorised monitoring and
                accountability.
              </p>
            </div>
          </div>

          <div className="workspace-grid workspace-grid-compact">
            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Search size={21} />
              </div>
              <h3>Activity Search</h3>
              <p>
                Search available audit records using approved filters,
                identifiers and date ranges.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Clock3 size={21} />
              </div>
              <h3>Timeline Investigation</h3>
              <p>
                Understand the sequence of recorded events during an
                administrative or security investigation.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <ShieldAlert size={21} />
              </div>
              <h3>Incident Review</h3>
              <p>
                Organise relevant security events and investigation findings
                for authorised review.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <FileText size={21} />
              </div>
              <h3>Audit Reporting</h3>
              <p>
                Prepare traceable activity reports and authorised audit
                exports.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">ACCOUNTABILITY FRAMEWORK</p>
              <h2>Audit and monitoring standards</h2>
              <p>
                Reliable monitoring requires accurate records, controlled
                access and responsible information handling.
              </p>
            </div>
          </div>

          <div className="workspace-policy">
            {auditStandards.map((standard, index) => (
              <div className="workspace-policy-item" key={standard}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{standard}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-notice">
          <div className="workspace-notice-icon">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3>Monitoring integration status</h3>
            <p>
              This page currently establishes the monitoring structure and
              intended capabilities. It does not yet display live activity
              records, visitor statistics or real-time system events.
              Existing audit records and platform data must be connected
              through verified, permission-controlled integrations.
              No existing database or audit history is modified by this page.
            </p>
          </div>
        </section>

        <div className="workspace-bottom">
          <span>VANTAGE X GROUP LTD — Estates & Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </div>
      </div>
    </main>
  );
              }
