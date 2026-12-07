
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  Mail,
  MessageSquare,
  Users,
  Handshake,
  BriefcaseBusiness,
  CreditCard,
  ShieldAlert,
  Megaphone,
  FileText,
  History,
  Send,
  Settings,
  ShieldCheck,
  Clock3,
  Radio,
} from "lucide-react";

const communicationAreas = [
  {
    title: "Notification Centre",
    description:
      "Central location for reviewing and managing notifications across all VANTAGE X platforms.",
    icon: Bell,
    status: "Management workspace",
  },
  {
    title: "Registration Alerts",
    description:
      "Monitor new registrations and prepare alerts for relevant administrators.",
    icon: Users,
    status: "Integration required",
  },
  {
    title: "Investor Application Notifications",
    description:
      "Manage notification workflows for submitted, reviewed, approved and rejected investor applications.",
    icon: BriefcaseBusiness,
    status: "Integration required",
  },
  {
    title: "Client Enquiry Notifications",
    description:
      "Organise alerts relating to client enquiries, property requests and customer support.",
    icon: MessageSquare,
    status: "Integration required",
  },
  {
    title: "Partnership Request Alerts",
    description:
      "Track communication workflows for partnership applications, proposals and decisions.",
    icon: Handshake,
    status: "Integration required",
  },
  {
    title: "Community Reports",
    description:
      "Prepare moderation alerts for reported posts, comments, accounts and other community concerns.",
    icon: Radio,
    status: "Integration required",
  },
  {
    title: "Payment Notifications",
    description:
      "Manage notification requirements for payment updates, invoices, receipts and outstanding balances.",
    icon: CreditCard,
    status: "Integration required",
  },
  {
    title: "Security Alerts",
    description:
      "Coordinate alerts for suspicious activity, login concerns and important security events.",
    icon: ShieldAlert,
    status: "Integration required",
  },
  {
    title: "Official Announcements",
    description:
      "Prepare authorised company-wide announcements and platform-specific notices.",
    icon: Megaphone,
    status: "Management workspace",
  },
  {
    title: "Administrator Communications",
    description:
      "Organise internal notices, operational updates and important administrative communications.",
    icon: Users,
    status: "Management workspace",
  },
  {
    title: "Email & Message Templates",
    description:
      "Plan reusable communication templates for applications, enquiries, reminders and announcements.",
    icon: FileText,
    status: "Template workspace",
  },
  {
    title: "Delivery History",
    description:
      "Provide a future record of delivery attempts, delivery status, failures and communication history.",
    icon: History,
    status: "Integration required",
  },
];

const governanceRules = [
  "Only authorised administrators may prepare or approve official communications.",
  "Recipients must be verified before sensitive information is sent.",
  "Communication history should be traceable by date, recipient, sender and outcome.",
  "Sensitive personal and financial information must be minimised.",
  "Failed deliveries and important alerts should be reviewed and escalated.",
];

export default function CommunicationsPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          Back to Executive Dashboard
        </Link>

        <section className="workspace-hero">
          <div className="workspace-hero-icon">
            <Bell size={27} />
          </div>

          <p className="workspace-eyebrow">
            CENTRAL ADMINISTRATION / COMMUNICATIONS
          </p>

          <h1>Notifications & Communication</h1>

          <p className="workspace-description">
            A central communication management environment for coordinating
            notifications, official announcements, operational messages and
            important alerts across the VANTAGE X ecosystem.
          </p>

          <div className="workspace-meta">
            <span>
              <ShieldCheck size={15} />
              Controlled communication
            </span>
            <span>
              <Clock3 size={15} />
              Integration pending
            </span>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">COMMUNICATION OPERATIONS</p>
              <h2>Communication departments</h2>
              <p>
                Select an operational area to understand its responsibilities
                and future management capabilities.
              </p>
            </div>
          </div>

          <div className="workspace-grid">
            {communicationAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article className="workspace-card" key={area.title}>
                  <div className="workspace-card-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  <div className="workspace-card-footer">
                    <span>{area.status}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">COMMUNICATION INFRASTRUCTURE</p>
              <h2>Future delivery channels</h2>
              <p>
                These channels can be connected after their providers,
                credentials, permissions and delivery procedures are verified.
              </p>
            </div>
          </div>

          <div className="workspace-grid workspace-grid-compact">
            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Mail size={21} />
              </div>
              <h3>Email Notifications</h3>
              <p>
                For verified email notifications, application updates and
                official correspondence.
              </p>
              <div className="workspace-card-footer">
                <span>Provider connection pending</span>
              </div>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <MessageSquare size={21} />
              </div>
              <h3>SMS & Messaging</h3>
              <p>
                For authorised SMS alerts and supported messaging services.
              </p>
              <div className="workspace-card-footer">
                <span>Provider connection pending</span>
              </div>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Send size={21} />
              </div>
              <h3>In-App Notifications</h3>
              <p>
                For platform notifications, account updates and user alerts
                within connected VANTAGE X applications.
              </p>
              <div className="workspace-card-footer">
                <span>Platform integration pending</span>
              </div>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Settings size={21} />
              </div>
              <h3>Delivery Configuration</h3>
              <p>
                Future configuration for approved providers, delivery rules,
                templates and notification preferences.
              </p>
              <div className="workspace-card-footer">
                <span>Configuration pending</span>
              </div>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">GOVERNANCE & PROTECTION</p>
              <h2>Communication control standards</h2>
              <p>
                Every communication process must protect users, company
                information and the integrity of the VANTAGE X organisation.
              </p>
            </div>
          </div>

          <div className="workspace-policy">
            {governanceRules.map((rule, index) => (
              <div className="workspace-policy-item" key={rule}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{rule}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-notice">
          <div className="workspace-notice-icon">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h3>Integration and operational status</h3>
            <p>
              This workspace currently provides the administrative structure
              and planned capabilities. No real messages have been sent, no
              delivery history has been generated and no communication
              provider has been connected through this page. Live operations
              will require verified integrations, appropriate access controls
              and delivery auditing.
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
