
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  MessageCircle,
  Mail,
  Send,
  Megaphone,
  MessagesSquare,
  Users,
  FileText,
  ShieldCheck,
  Clock3,
  CheckCircle2,
  History,
  ClipboardList,
  Database,
  CalendarDays,
  Headphones,
  MessageSquareText,
  Smartphone,
  Globe,
  Settings,
  LockKeyhole,
  Radio,
} from "lucide-react";

const communicationAreas = [
  {
    title: "Member Notifications",
    description:
      "Organise proposed notifications for relevant member activities and platform updates.",
    icon: Bell,
  },
  {
    title: "Official Announcements",
    description:
      "Coordinate approved announcements from VANTAGE X COMMUNITY administration.",
    icon: Megaphone,
  },
  {
    title: "Email Communication",
    description:
      "Structure official email communication and proposed delivery records.",
    icon: Mail,
  },
  {
    title: "In-App Messaging",
    description:
      "Plan communication experiences within the Community platform.",
    icon: MessageCircle,
  },
  {
    title: "Community Discussions",
    description:
      "Support organised communication around community discussions and activities.",
    icon: MessagesSquare,
  },
  {
    title: "Broadcast Communication",
    description:
      "Organise approved messages intended for relevant member groups.",
    icon: Radio,
  },
  {
    title: "Creator Communication",
    description:
      "Coordinate official notices and communication relating to creators.",
    icon: Users,
  },
  {
    title: "Event Notifications",
    description:
      "Plan reminders and updates for approved community events.",
    icon: CalendarDays,
  },
  {
    title: "Mobile Notifications",
    description:
      "Structure future mobile notification preferences and delivery requirements.",
    icon: Smartphone,
  },
  {
    title: "Communication Support",
    description:
      "Organise communication assistance and member support procedures.",
    icon: Headphones,
  },
  {
    title: "Communication Templates",
    description:
      "Maintain proposed templates for consistent official communication.",
    icon: FileText,
  },
  {
    title: "Communication Settings",
    description:
      "Define proposed channel preferences, controls and communication standards.",
    icon: Settings,
  },
];

const communicationChannels = [
  {
    title: "In-App Notifications",
    description:
      "Notifications displayed within the Community application.",
  },
  {
    title: "Email",
    description:
      "Official email messages and relevant account communications.",
  },
  {
    title: "Push Notifications",
    description:
      "Mobile and browser notification delivery where supported and permitted.",
  },
  {
    title: "Community Announcements",
    description:
      "Approved notices published for the intended community audience.",
  },
  {
    title: "Direct Messaging",
    description:
      "Private member communication subject to platform permissions and privacy controls.",
  },
  {
    title: "Support Communication",
    description:
      "Official communication for assistance and service-related matters.",
  },
];

const communicationControls = [
  {
    title: "Message Approval",
    description:
      "Provide an approval process for designated official communications.",
    icon: CheckCircle2,
  },
  {
    title: "Audience Selection",
    description:
      "Define the intended recipient group before communication is authorised.",
    icon: Users,
  },
  {
    title: "Delivery Records",
    description:
      "Structure records of messages and their delivery outcomes.",
    icon: ClipboardList,
  },
  {
    title: "Communication History",
    description:
      "Maintain an organised history of authorised communication activities.",
    icon: History,
  },
  {
    title: "Notification Preferences",
    description:
      "Respect member preferences and applicable notification settings.",
    icon: Settings,
  },
  {
    title: "Access Protection",
    description:
      "Restrict sensitive communication tools to authorised administrators.",
    icon: LockKeyhole,
  },
];

const communicationStandards = [
  "Use accurate and approved information in official announcements.",
  "Respect member notification and communication preferences.",
  "Protect private messages and confidential communication records.",
  "Avoid unsolicited or excessive communications.",
  "Use appropriate recipient groups for targeted announcements.",
  "Maintain records of significant official communications.",
  "Restrict broadcast and messaging permissions to authorised roles.",
  "Provide clear and professional communication to members.",
  "Follow applicable privacy, security and retention requirements.",
];

const proposedMessageFields = [
  "Communication reference",
  "Message subject and content",
  "Communication category",
  "Sender or responsible administrator",
  "Intended recipient group",
  "Delivery channel",
  "Approval status",
  "Scheduled or submission date",
  "Delivery outcome",
  "Failure or retry information",
  "Communication history",
];

export default function CommunityCommunicationsPage() {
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
            COMMUNITY MANAGEMENT / COMMUNICATION OPERATIONS
          </div>

          <h1>Notifications &amp; Communication</h1>

          <p>
            A central communication administration
            framework for VANTAGE X COMMUNITY. Organise
            official announcements, member notifications,
            messaging channels, communication templates,
            delivery records and professional community
            communication procedures.
          </p>

          <div className="workspace-status">
            <span />
            Communication services — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Secure, respectful and accountable communication</strong>

            <p>
              Communication tools must respect member
              privacy, consent, notification preferences
              and assigned administrative permissions.
              This page is currently a management framework:
              it does not send emails, push notifications,
              broadcasts or direct messages.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMMUNICATION DEPARTMENTS
              </span>

              <h2>Communication management areas</h2>

              <p>
                Twelve proposed areas for managing
                Community communication operations.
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
                COMMUNICATION CHANNELS
              </span>

              <h2>Supported channel framework</h2>

              <p>
                Proposed channels for future communication
                service integration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {communicationChannels.map((channel, index) => (
              <div
                className="information-row"
                key={channel.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <MessageSquareText size={18} />

                <div>
                  <strong>{channel.title}</strong>
                  <p>{channel.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMMUNICATION RECORDS
              </span>

              <h2>Proposed message information</h2>

              <p>
                Information required for accountable
                communication administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedMessageFields.map((field, index) => (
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
                ADMINISTRATIVE CONTROLS
              </span>

              <h2>Planned communication controls</h2>

              <p>
                Proposed controls for secure and
                accountable communication operations.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {communicationControls.map((control) => {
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
                COMMUNICATION GOVERNANCE
              </span>

              <h2>Communication standards</h2>

              <p>
                Principles for maintaining responsible
                and professional communication.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {communicationStandards.map((standard) => (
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

          <h2>No live communication services connected</h2>

          <p>
            Email delivery, push notifications, in-app
            messaging, broadcast announcements, scheduling,
            delivery tracking and communication history
            are not currently connected. Future integration
            will require verified providers, secure
            permissions and appropriate member preferences.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified communication integration.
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
