"use client";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  Headphones,
  MessageSquare,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

const clientAreas = [
  {
    title: "Client Directory",
    description:
      "Review client accounts, profile information, registration records and account status.",
    icon: Users,
    status: "Workspace prepared",
  },
  {
    title: "Property Enquiries",
    description:
      "Organise property enquiries, viewing requests and client expressions of interest.",
    icon: Building2,
    status: "Workspace prepared",
  },
  {
    title: "Reservations & Bookings",
    description:
      "Monitor reservation requests, booking records and relevant client communications.",
    icon: CalendarDays,
    status: "Workspace prepared",
  },
  {
    title: "Client Requests",
    description:
      "Review submitted requests, service needs and follow-up requirements.",
    icon: ClipboardList,
    status: "Workspace prepared",
  },
  {
    title: "Complaints & Support",
    description:
      "Coordinate complaints, support cases, resolutions and service feedback.",
    icon: Headphones,
    status: "Workspace prepared",
  },
  {
    title: "Client Documents",
    description:
      "Organise relevant client documents, verification records and document history.",
    icon: FileText,
    status: "Workspace prepared",
  },
  {
    title: "Client Communications",
    description:
      "Prepare a central workspace for client correspondence and official updates.",
    icon: MessageSquare,
    status: "Workspace prepared",
  },
  {
    title: "Client Reports",
    description:
      "Prepare client activity, enquiry and service-performance reporting.",
    icon: ArrowUpRight,
    status: "Workspace prepared",
  },
];

const principles = [
  "Client information must only be accessible to authorised administrators.",
  "Sensitive account changes must require appropriate permissions.",
  "Client records and administrative actions must be traceable.",
  "Reports must use verified platform data, not invented figures.",
];

export default function ClientManagementPage() {
  return (
    <main className="workspace-page">
      <header className="workspace-topbar">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          <span>Back to Executive Dashboard</span>
        </Link>

        <div className="workspace-brand">
          <span className="workspace-brand-mark">VX</span>
          <span>VANTAGE X <small>SUPER ADMINISTRATION</small></span>
        </div>
      </header>

      <section className="workspace-hero">
        <div className="workspace-eyebrow">
          CLIENT PORTAL MANAGEMENT
        </div>

        <h1>Client Relationship & Service Administration</h1>

        <p>
          A central administrative workspace for managing client relationships,
          property enquiries, service requests, reservations, documents,
          communications and client experience across VANTAGE X GROUP LTD.
        </p>

        <div className="workspace-hero-tags">
          <span><ShieldCheck size={15} /> Controlled administration</span>
          <span><Users size={15} /> Client relationship management</span>
          <span><CheckCircle2 size={15} /> Traceable operations</span>
        </div>
      </section>

      <section className="workspace-section">
        <div className="workspace-section-heading">
          <div>
            <span className="workspace-eyebrow">MANAGEMENT DEPARTMENTS</span>
            <h2>Client Administration Centre</h2>
            <p>
              Select a department to explore its planned administrative
              capabilities.
            </p>
          </div>
        </div>

        <div className="workspace-grid">
          {clientAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="workspace-card" key={area.title}>
                <div className="workspace-card-icon">
                  <Icon size={21} />
                </div>

                <div className="workspace-card-content">
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>

                <div className="workspace-card-footer">
                  <span>{area.status}</span>
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="workspace-information">
        <div className="workspace-information-icon">
          <ShieldCheck size={25} />
        </div>

        <div>
          <span className="workspace-eyebrow">DATA PROTECTION & GOVERNANCE</span>
          <h2>Responsible Client Administration</h2>
          <p>
            Client records, documents and service activities will be connected
            only through verified and authorised integrations. This workspace
            currently provides its administrative structure; it does not yet
            display live client records or perform changes to existing systems.
          </p>

          <ul>
            {principles.map((principle) => (
              <li key={principle}>
                <CheckCircle2 size={16} />
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="workspace-footer">
        <span>VANTAGE X GROUP LTD — Estates & Co.</span>
        <span>Building Value. Creating Opportunities.</span>
      </footer>
    </main>
  );
                }
