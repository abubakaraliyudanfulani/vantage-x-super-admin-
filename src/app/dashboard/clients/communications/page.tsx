
import Link from "next/link";
import {
  ArrowLeft,
  MessageCircle,
  Mail,
  Bell,
  Send,
  Users,
  Megaphone,
  MessagesSquare,
  FileText,
  ShieldCheck,
  Clock3,
  CheckCircle2,
  History,
  Phone,
  Building2,
  Globe,
  ClipboardList,
  Database,
  CalendarDays,
  Headphones,
} from "lucide-react";

const communicationAreas = [
  {
    title: "Client Messaging",
    description:
      "Organise client correspondence and authorised messaging activities.",
    icon: MessagesSquare,
  },
  {
    title: "Email Communications",
    description:
      "Structure official email correspondence, responses and communication records.",
    icon: Mail,
  },
  {
    title: "Client Notifications",
    description:
      "Plan important account, service and administrative notifications.",
    icon: Bell,
  },
  {
    title: "Announcements",
    description:
      "Prepare official client announcements and approved company updates.",
    icon: Megaphone,
  },
  {
    title: "Communication Campaigns",
    description:
      "Organise proposed communication campaigns for relevant client groups.",
    icon: Send,
  },
  {
    title: "Communication History",
    description:
      "Maintain an organised history of authorised client correspondence.",
    icon: History,
  },
  {
    title: "Telephone Communications",
    description:
      "Structure official telephone contact records and follow-up procedures.",
    icon: Phone,
  },
  {
    title: "Support Communications",
    description:
      "Coordinate communication related to client assistance and support cases.",
    icon: Headphones,
  },
];

const communicationChannels = [
  "Official company email",
  "Client portal notifications",
  "Approved messaging services",
  "Telephone communication",
  "Website announcements",
  "Project-related updates",
  "Official letters and documents",
  "Approved business correspondence",
];

const messageCategories = [
  "Account and registration updates",
  "Application status notifications",
  "Project announcements",
  "Property and service updates",
  "Document verification updates",
  "Payment and financial notifications",
  "Support request responses",
  "Important company announcements",
  "Service information and reminders",
  "General client correspondence",
];

const communicationWorkflow = [
  "Communication prepared",
  "Content reviewed",
  "Authorised approval",
  "Scheduled or ready to send",
  "Dispatched through approved channel",
  "Delivery status reviewed",
  "Response recorded where applicable",
  "Communication archived",
];

const communicationStandards = [
  "Use approved VANTAGE X communication channels.",
  "Verify the intended recipient before sending confidential information.",
  "Obtain appropriate approval for official company announcements.",
  "Respect client communication preferences and applicable consent requirements.",
  "Protect personal, financial and corporate information.",
  "Keep appropriate records of important business correspondence.",
  "Avoid misleading statements and unapproved commitments.",
  "Restrict communication tools to authorised personnel.",
];

const futureCapabilities = [
  {
    title: "Compose Communication",
    description:
      "Introduce an authorised interface for preparing client correspondence.",
    icon: MessageCircle,
  },
  {
    title: "Send Notifications",
    description:
      "Connect approved notification services for relevant client updates.",
    icon: Bell,
  },
  {
    title: "Schedule Announcements",
    description:
      "Organise approved announcements for planned publication.",
    icon: CalendarDays,
  },
  {
    title: "Manage Recipients",
    description:
      "Organise authorised communication audiences and recipient groups.",
    icon: Users,
  },
  {
    title: "Communication Reports",
    description:
      "Prepare reporting structures for communication activity and delivery.",
    icon: ClipboardList,
  },
  {
    title: "Official Correspondence",
    description:
      "Maintain structured company letters and approved communication documents.",
    icon: FileText,
  },
];

export default function ClientCommunicationsPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/clients"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Client Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            CLIENT MANAGEMENT / COMMUNICATIONS
          </div>

          <h1>Client Communications Centre</h1>

          <p>
            A central administrative workspace designed
            to organise official client correspondence,
            messaging, notifications, announcements,
            communication campaigns and business updates
            across VANTAGE X GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Communication management — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Controlled and accountable communication</strong>

            <p>
              Official communication must be accurate,
              appropriately authorised and delivered
              through approved channels. This workspace
              currently provides a management structure
              only. It does not send emails, messages,
              announcements or notifications.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMMUNICATION ADMINISTRATION
              </span>

              <h2>Communication management areas</h2>

              <p>
                Planned departments for managing client
                communication activities.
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

              <h2>Official communication channels</h2>

              <p>
                Proposed channels for structured client
                communication.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {communicationChannels.map((channel, index) => (
              <div
                className="information-row"
                key={channel}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Globe size={17} />

                <span>{channel}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                MESSAGE CLASSIFICATION
              </span>

              <h2>Client communication categories</h2>

              <p>
                Suggested categories for organising
                different types of correspondence.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {messageCategories.map((category, index) => (
              <div
                className="information-row"
                key={category}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <MessageCircle size={17} />

                <span>{category}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMMUNICATION WORKFLOW
              </span>

              <h2>Proposed communication lifecycle</h2>

              <p>
                An illustrative approval and delivery
                process for official correspondence.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {communicationWorkflow.map((stage, index) => (
              <div
                className="information-row"
                key={stage}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <CheckCircle2 size={17} />

                <span>{stage}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE COMMUNICATION TOOLS
              </span>

              <h2>Planned communication capabilities</h2>

              <p>
                Features to be introduced after the
                required services, permissions and
                approval controls are verified.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {futureCapabilities.map((capability) => {
              const Icon = capability.icon;

              return (
                <article
                  className="management-card"
                  key={capability.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{capability.title}</h3>

                  <p>{capability.description}</p>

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

              <h2>Professional communication standards</h2>

              <p>
                Principles for secure, reliable and
                responsible business communication.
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

          <h2>No live communication service connected</h2>

          <p>
            This workspace is not currently connected
            to an email provider, messaging service,
            notification system or communication
            database. No existing client communication
            records are being modified. Future
            integrations will require verified
            permissions and appropriate security controls.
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
