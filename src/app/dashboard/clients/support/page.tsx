
import Link from "next/link";
import {
  ArrowLeft,
  Headset,
  MessageCircle,
  LifeBuoy,
  TicketCheck,
  Clock3,
  ShieldCheck,
  Users,
  FileText,
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  History,
  Bell,
  Phone,
  Mail,
  Building2,
  ChartNoAxesCombined,
  Database,
} from "lucide-react";

const supportAreas = [
  {
    title: "Support Requests",
    description:
      "Organise incoming client questions, service requests and reported concerns.",
    icon: LifeBuoy,
  },
  {
    title: "Support Ticket Management",
    description:
      "Provide a structured approach to recording and tracking individual support cases.",
    icon: TicketCheck,
  },
  {
    title: "Client Assistance",
    description:
      "Coordinate authorised assistance for clients using VANTAGE X services.",
    icon: Headset,
  },
  {
    title: "Complaints Management",
    description:
      "Organise complaints, investigations, responses and resolution records.",
    icon: AlertCircle,
  },
  {
    title: "Communication History",
    description:
      "Maintain an organised history of authorised client support interactions.",
    icon: History,
  },
  {
    title: "Support Notifications",
    description:
      "Plan notifications for important support updates and case developments.",
    icon: Bell,
  },
  {
    title: "Support Team Administration",
    description:
      "Structure support responsibilities and authorised staff assignments.",
    icon: Users,
  },
  {
    title: "Support Performance",
    description:
      "Prepare reporting structures for support workload and service quality.",
    icon: ChartNoAxesCombined,
  },
];

const requestTypes = [
  "General enquiries",
  "Account and registration assistance",
  "Project-related enquiries",
  "Property-related enquiries",
  "Document and verification assistance",
  "Payment and financial enquiries",
  "Technical support",
  "Complaints and service concerns",
  "Partnership and business enquiries",
  "Other client assistance",
];

const ticketStages = [
  "Received",
  "Awaiting assignment",
  "Assigned",
  "Under investigation",
  "Awaiting client response",
  "Resolution proposed",
  "Resolved",
  "Closed",
];

const priorityLevels = [
  {
    title: "Critical",
    description:
      "Urgent matters requiring immediate authorised attention.",
  },
  {
    title: "High",
    description:
      "Important matters requiring prompt review and action.",
  },
  {
    title: "Normal",
    description:
      "Standard requests handled through the normal support process.",
  },
  {
    title: "Low",
    description:
      "Non-urgent questions and general assistance requests.",
  },
];

const supportStandards = [
  "Acknowledge client requests through approved communication channels.",
  "Assign support cases to appropriately authorised personnel.",
  "Protect confidential client information during every interaction.",
  "Maintain clear records of decisions and case progress.",
  "Escalate unresolved or sensitive matters to authorised management.",
  "Avoid promising outcomes that have not been approved or verified.",
  "Record resolution details before closing support cases.",
  "Review recurring complaints to identify service improvements.",
];

const futureTools = [
  {
    title: "Create Support Ticket",
    description:
      "Introduce a controlled process for recording new support cases.",
    icon: ClipboardList,
  },
  {
    title: "Client Messaging",
    description:
      "Connect authorised support conversations with approved messaging services.",
    icon: MessageCircle,
  },
  {
    title: "Email Support",
    description:
      "Integrate approved email communication and response management.",
    icon: Mail,
  },
  {
    title: "Telephone Support",
    description:
      "Organise authorised telephone support records and contact procedures.",
    icon: Phone,
  },
  {
    title: "Support Documentation",
    description:
      "Maintain approved guidance, frequently asked questions and service references.",
    icon: FileText,
  },
  {
    title: "Case Resolution",
    description:
      "Introduce documented review, escalation and resolution procedures.",
    icon: CheckCircle2,
  },
];

export default function ClientSupportPage() {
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
            CLIENT MANAGEMENT / SUPPORT & ASSISTANCE
          </div>

          <h1>Client Support Centre</h1>

          <p>
            A centralised administrative workspace designed
            to organise client assistance, support requests,
            complaints, service enquiries, communication
            records and issue resolution across VANTAGE X
            GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Client support — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Professional client assistance and accountability</strong>

            <p>
              Every client concern should receive appropriate
              attention, responsible handling and traceable
              follow-up. This workspace currently provides
              an administrative structure only. It does not
              receive live support requests, send messages,
              create tickets or connect to an external
              support service.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                SUPPORT ADMINISTRATION
              </span>

              <h2>Support management areas</h2>

              <p>
                Planned departments for coordinating
                client support operations.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {supportAreas.map((area) => {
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
                CLIENT REQUEST CLASSIFICATION
              </span>

              <h2>Support request categories</h2>

              <p>
                Proposed classifications for organising
                different types of client enquiries.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {requestTypes.map((type, index) => (
              <div
                className="information-row"
                key={type}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <MessageCircle size={17} />

                <span>{type}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                SUPPORT WORKFLOW
              </span>

              <h2>Proposed support ticket lifecycle</h2>

              <p>
                An illustrative process for managing
                support cases from receipt to closure.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {ticketStages.map((stage, index) => (
              <div
                className="information-row"
                key={stage}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <TicketCheck size={17} />

                <span>{stage}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                RESPONSE PRIORITIES
              </span>

              <h2>Proposed support priority levels</h2>

              <p>
                Suggested priority classifications for
                future support case management.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {priorityLevels.map((priority) => (
              <article
                className="management-card"
                key={priority.title}
              >
                <div className="area-icon">
                  <Clock3 size={22} />
                </div>

                <h3>{priority.title}</h3>

                <p>{priority.description}</p>

                <div className="card-bottom">
                  <span className="pending-dot" />
                  <span>Proposed classification</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE SUPPORT CAPABILITIES
              </span>

              <h2>Planned support tools</h2>

              <p>
                Capabilities to be introduced after the
                required integrations and permissions
                have been verified.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {futureTools.map((tool) => {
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
                SERVICE QUALITY
              </span>

              <h2>Client support standards</h2>

              <p>
                Principles for responsible, professional
                and accountable client assistance.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {supportStandards.map((standard) => (
              <div
                className="information-row"
                key={standard}
              >
                <CheckCircle2 size={17} />
                <span>{standard}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live support system connected</h2>

          <p>
            This workspace is not yet connected to a
            support ticket database, messaging provider,
            email service or telephone management system.
            No existing client support records are being
            modified. Live support operations will require
            verified integrations and appropriate access
            permissions.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Awaiting verified support integration.</span>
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
