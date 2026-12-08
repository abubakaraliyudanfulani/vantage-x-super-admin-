
import Link from "next/link";
import {
  ArrowLeft,
  MessagesSquare,
  Mail,
  Bell,
  Megaphone,
  Send,
  Users,
  FileText,
  ShieldCheck,
  ClipboardList,
  History,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Database,
  MessageSquareText,
  LockKeyhole,
} from "lucide-react";

const communicationAreas = [
  {
    title: "Investor Announcements",
    description:
      "Organise official company announcements intended for investors.",
    icon: Megaphone,
  },
  {
    title: "Investor Correspondence",
    description:
      "Structure authorised investor-related correspondence and communication records.",
    icon: Mail,
  },
  {
    title: "Notifications",
    description:
      "Plan important investor notices and future notification delivery workflows.",
    icon: Bell,
  },
  {
    title: "Communication Centre",
    description:
      "Provide a central administrative view of investor communication activities.",
    icon: MessagesSquare,
  },
  {
    title: "Communication History",
    description:
      "Maintain traceable records of approved communications and relevant activities.",
    icon: History,
  },
  {
    title: "Communication Templates",
    description:
      "Organise reusable templates for consistent official communications.",
    icon: FileText,
  },
];

const communicationTypes = [
  "Company announcements",
  "Investment opportunity updates",
  "Project development updates",
  "Investor application notices",
  "Administrative notifications",
  "Meeting invitations",
  "Important policy updates",
  "General investor correspondence",
];

const communicationControls = [
  "Verify recipients before sending confidential information.",
  "Require appropriate approval for official company announcements.",
  "Protect investor contact information.",
  "Keep records of authorised communication activities.",
  "Avoid misleading investment or financial representations.",
  "Provide appropriate handling for communication preferences.",
];

const futureChannels = [
  {
    title: "Email Communication",
    description:
      "Official investor correspondence and approved email notifications.",
    icon: Mail,
  },
  {
    title: "Platform Notifications",
    description:
      "Important notices displayed within authorised investor accounts.",
    icon: Bell,
  },
  {
    title: "Investor Messaging",
    description:
      "A structured communication channel for authorised investor interactions.",
    icon: MessageSquareText,
  },
  {
    title: "Official Notices",
    description:
      "Company-approved announcements, updates and important notices.",
    icon: Send,
  },
];

export default function InvestorCommunicationsPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/investors"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Investor Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            INVESTOR MANAGEMENT / COMMUNICATIONS
          </div>

          <h1>Investor Communications</h1>

          <p>
            A central communication administration
            workspace for organising investor announcements,
            official correspondence, notifications,
            communication templates and communication
            history across VANTAGE X GROUP LTD.
          </p>

          <div className="workspace-status">
            <span />
            Communication services — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Controlled and accountable communication</strong>
            <p>
              This page currently provides a proposed
              administrative structure. It does not send
              emails, deliver notifications, access investor
              messages or contact any investor. Future
              communication features will require verified
              integrations, recipient permissions and
              appropriate approval controls.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMMUNICATION ADMINISTRATION
              </span>

              <h2>Management areas</h2>

              <p>
                The planned capabilities for managing
                official investor communications.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {communicationAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  className="management-card"
                  key={area.title}
                >
                  <div className="card-top">
                    <div className="area-icon">
                      <Icon size={22} />
                    </div>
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
                COMMUNICATION CLASSIFICATION
              </span>

              <h2>Proposed communication categories</h2>

              <p>
                Illustrative categories for organising
                investor-related communication.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {communicationTypes.map((type, index) => (
              <div
                className="information-row"
                key={type}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <CheckCircle2 size={17} />

                <span>{type}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE COMMUNICATION CHANNELS
              </span>

              <h2>Communication delivery channels</h2>

              <p>
                Proposed channels that can be connected
                when the required services are configured.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {futureChannels.map((channel) => {
              const Icon = channel.icon;

              return (
                <article
                  className="management-card"
                  key={channel.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{channel.title}</h3>

                  <p>{channel.description}</p>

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
                COMMUNICATION GOVERNANCE
              </span>

              <h2>Communication protection standards</h2>

              <p>
                Recommended safeguards for professional
                investor communication.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {communicationControls.map((control) => (
              <div
                className="information-row"
                key={control}
              >
                <ShieldCheck size={17} />
                <span>{control}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ADMINISTRATIVE OVERSIGHT
              </span>

              <h2>Planned communication controls</h2>

              <p>
                Additional capabilities for future
                communication administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            <article className="management-card">
              <div className="area-icon">
                <Users size={22} />
              </div>

              <h3>Recipient Management</h3>

              <p>
                Organise authorised recipient groups
                and investor communication preferences.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <ClipboardList size={22} />
              </div>

              <h3>Approval Workflow</h3>

              <p>
                Introduce review and approval procedures
                before sensitive official communications.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <CalendarDays size={22} />
              </div>

              <h3>Communication Scheduling</h3>

              <p>
                Plan approved announcements and
                scheduled notifications.
              </p>
            </article>

            <article className="management-card">
              <div className="area-icon">
                <LockKeyhole size={22} />
              </div>

              <h3>Privacy Protection</h3>

              <p>
                Protect investor contact details,
                confidential correspondence and access.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live communication services connected</h2>

          <p>
            No investor emails, messages, notifications
            or communication histories are currently
            being retrieved or delivered through this
            workspace. Future integrations will be
            configured with appropriate permissions,
            security and approval procedures.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Awaiting verified communication integration.</span>
          </div>
        </section>

        <footer className="workspace-footer">
          <span>VANTAGE X GROUP LTD — Estates & Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </footer>
      </div>
    </main>
  );
                  }
