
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
  Globe,
  ClipboardList,
  Database,
  CalendarDays,
  Headphones,
  MailCheck,
  MessageSquareText,
} from "lucide-react";

const communicationAreas = [
  {
    title: "Official Correspondence",
    description:
      "Organise formal business correspondence between VANTAGE X GROUP LTD and authorised partners.",
    icon: Mail,
  },
  {
    title: "Partner Announcements",
    description:
      "Structure important company announcements and partnership-related updates.",
    icon: Megaphone,
  },
  {
    title: "Direct Partner Messages",
    description:
      "Provide a proposed framework for authorised one-to-one partner communication.",
    icon: MessageCircle,
  },
  {
    title: "Group Communications",
    description:
      "Organise communications involving multiple authorised partners.",
    icon: MessagesSquare,
  },
  {
    title: "Meeting Notifications",
    description:
      "Structure meeting invitations, reminders and official meeting updates.",
    icon: CalendarDays,
  },
  {
    title: "Communication History",
    description:
      "Maintain a proposed record of official correspondence and communication events.",
    icon: History,
  },
  {
    title: "Email Management",
    description:
      "Organise authorised email correspondence and delivery references.",
    icon: MailCheck,
  },
  {
    title: "Partner Support",
    description:
      "Provide a structured communication channel for partner enquiries and assistance.",
    icon: Headphones,
  },
];

const communicationChannels = [
  {
    title: "Official Email",
    description: "Formal messages, notices and business correspondence.",
  },
  {
    title: "Telephone Communication",
    description: "Documented telephone contact and authorised follow-ups.",
  },
  {
    title: "Portal Notifications",
    description: "Important updates displayed within the partner portal.",
  },
  {
    title: "Internal Messaging",
    description: "Proposed secure messaging between authorised platform users.",
  },
  {
    title: "Meetings and Events",
    description: "Meeting invitations, schedules and documented outcomes.",
  },
  {
    title: "Official Announcements",
    description: "Company-wide and partnership-specific announcements.",
  },
];

const proposedMessageStatuses = [
  {
    title: "Draft",
    description: "A communication prepared but not submitted for approval.",
  },
  {
    title: "Under Review",
    description: "The communication is awaiting an authorised review.",
  },
  {
    title: "Approved",
    description: "The communication has received the required approval.",
  },
  {
    title: "Scheduled",
    description: "The communication is prepared for an approved future delivery.",
  },
  {
    title: "Sent",
    description: "The communication has been submitted to the delivery service.",
  },
  {
    title: "Delivery Confirmed",
    description: "A connected provider has returned a delivery confirmation.",
  },
  {
    title: "Failed",
    description: "The delivery service has reported an unsuccessful attempt.",
  },
  {
    title: "Archived",
    description: "The communication is retained for authorised reference.",
  },
];

const proposedCommunicationFields = [
  "Unique communication reference",
  "Partner or recipient reference",
  "Communication category",
  "Communication channel",
  "Subject or message title",
  "Message content reference",
  "Related partnership agreement",
  "Related project reference",
  "Authorised sender",
  "Reviewing officer",
  "Approval reference",
  "Creation date",
  "Scheduled delivery date",
  "Delivery status",
  "Provider delivery reference",
  "Attachment references",
  "Communication history",
  "Archiving and retention status",
];

const communicationControls = [
  {
    title: "Authorised Messaging",
    description:
      "Restrict communication creation and access to approved platform users.",
    icon: ShieldCheck,
  },
  {
    title: "Message Review",
    description:
      "Support review and approval before sensitive official communications are sent.",
    icon: ClipboardList,
  },
  {
    title: "Delivery Monitoring",
    description:
      "Organise delivery references and provider-reported communication outcomes.",
    icon: Send,
  },
  {
    title: "Partner Notifications",
    description:
      "Structure important notifications for relevant partnership activities.",
    icon: Bell,
  },
  {
    title: "Communication Records",
    description:
      "Maintain traceable correspondence and authorised communication history.",
    icon: History,
  },
  {
    title: "Confidentiality Protection",
    description:
      "Protect private business correspondence and sensitive partner information.",
    icon: LockIcon,
  },
];

const communicationStandards = [
  "Verify the identity and authority of communication recipients.",
  "Use approved company communication channels.",
  "Protect confidential partner information.",
  "Require appropriate approval for sensitive announcements.",
  "Keep records of important official correspondence.",
  "Avoid sending duplicate or unauthorised messages.",
  "Record delivery outcomes where a provider supports confirmation.",
  "Restrict access to private communication records.",
  "Maintain appropriate communication retention policies.",
  "Escalate unresolved partner enquiries through authorised channels.",
];

function LockIcon({ size = 22 }: { size?: number }) {
  return <ShieldCheck size={size} />;
}

export default function PartnershipCommunicationsPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/partnerships"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Partnership Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            PARTNERSHIP MANAGEMENT / COMMUNICATIONS
          </div>

          <h1>Partner Communications</h1>

          <p>
            A central communication administration
            workspace designed to organise official
            correspondence, partner notifications,
            announcements, meetings, messaging and
            communication history across the VANTAGE X
            partnership network.
          </p>

          <div className="workspace-status">
            <span />
            Communication services — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Secure and accountable communication</strong>

            <p>
              Official partner communications must be
              accurate, authorised and appropriately
              documented. Access to confidential messages,
              attachments and correspondence records
              should be restricted according to approved
              responsibilities. No email, SMS or messaging
              service is currently connected to this page.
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
                Proposed departments for managing
                partnership correspondence and engagement.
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
                A proposed framework for managing different
                communication methods.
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

                <MessageSquareText size={17} />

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
                COMMUNICATION LIFECYCLE
              </span>

              <h2>Proposed message statuses</h2>

              <p>
                A structured process for reviewing,
                authorising and documenting communications.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedMessageStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Mail size={17} />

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
                COMMUNICATION RECORD STRUCTURE
              </span>

              <h2>Proposed communication information</h2>

              <p>
                Information fields to consider when
                implementing the communication system.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedCommunicationFields.map((field, index) => (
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
                COMMUNICATION CONTROLS
              </span>

              <h2>Communication administration capabilities</h2>

              <p>
                Planned capabilities for secure and
                accountable partner engagement.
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

              <h2>Communication protection standards</h2>

              <p>
                Principles for responsible partner
                communication and information management.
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
            This workspace does not currently send emails,
            deliver SMS messages, provide live messaging,
            manage an active communication inbox or store
            real partner correspondence. These capabilities
            require verified communication providers,
            secure integrations and appropriate access
            controls.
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
