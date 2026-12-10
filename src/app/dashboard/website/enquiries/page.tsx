
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
  Users,
  Inbox,
  Clock3,
  ShieldCheck,
  FileText,
} from "lucide-react";

const enquiryChannels = [
  {
    title: "Website Contact Forms",
    description:
      "Enquiries submitted through the corporate website contact forms.",
    icon: Mail,
  },
  {
    title: "WhatsApp Enquiries",
    description:
      "Business conversations and enquiries received through WhatsApp.",
    icon: MessageCircle,
  },
  {
    title: "Telephone Enquiries",
    description:
      "Direct telephone enquiries requiring appropriate follow-up.",
    icon: Phone,
  },
  {
    title: "Business & Partnership Enquiries",
    description:
      "Requests from organisations, investors, developers and potential partners.",
    icon: Users,
  },
];

const enquiryStages = [
  "New enquiry",
  "Under review",
  "Assigned",
  "Awaiting response",
  "Resolved",
  "Archived",
];

const informationFields = [
  "Enquirer's full name",
  "Email address and telephone number",
  "Enquiry category",
  "Subject and message",
  "Date received",
  "Assigned administrator",
  "Response history",
  "Resolution status",
];

export default function EnquiriesPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/website"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Website Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            WEBSITE MANAGEMENT / CUSTOMER RELATIONS
          </div>

          <h1>Enquiries & Contacts</h1>

          <p>
            A central administration workspace designed to organise,
            review and manage communications received by VANTAGE X
            GROUP LTD from customers, investors, partners and the
            general public.
          </p>

          <div className="workspace-status">
            <span />
            Administration workspace — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Data integrity and privacy</strong>
            <p>
              This workspace currently provides the management
              structure only. It is not yet connected to a live
              enquiry database, email inbox or WhatsApp account.
              No customer records are being displayed or modified.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                COMMUNICATION CHANNELS
              </span>
              <h2>Where enquiries originate</h2>
              <p>
                Organise incoming communications across the
                company&apos;s business channels.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {enquiryChannels.map((channel) => {
              const Icon = channel.icon;

              return (
                <article
                  className="management-card"
                  key={channel.title}
                >
                  <div className="card-top">
                    <div className="area-icon">
                      <Icon size={22} />
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="card-arrow"
                    />
                  </div>

                  <h3>{channel.title}</h3>
                  <p>{channel.description}</p>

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
                ENQUIRY MANAGEMENT
              </span>
              <h2>Enquiry workflow</h2>
              <p>
                A proposed review process for handling enquiries
                consistently and professionally.
              </p>
            </div>
          </div>

          <div className="workflow-list">
            {enquiryStages.map((stage, index) => (
              <div className="workflow-item" key={stage}>
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{stage}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                RECORD STRUCTURE
              </span>
              <h2>Enquiry information</h2>
              <p>
                These are the proposed details an authorised
                administrator should be able to review.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {informationFields.map((field) => (
              <div
                className="information-row"
                key={field}
              >
                <FileText size={17} />
                <span>{field}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Inbox size={34} />

          <h2>Enquiry inbox is awaiting connection</h2>

          <p>
            Once the appropriate data source and permissions
            are verified, authorised administrators can review
            incoming enquiries, assign responsibility, record
            responses and track resolution.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Live enquiry records are not connected yet.</span>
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
