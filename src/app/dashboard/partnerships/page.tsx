"use client";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  FileSignature,
  FileText,
  Handshake,
  Mail,
  MessagesSquare,
  Network,
  ShieldCheck,
  Users,
} from "lucide-react";

const partnershipAreas = [
  {
    title: "Partner Directory",
    description:
      "Review registered partners, organisation profiles, partnership categories and account records.",
    icon: Users,
  },
  {
    title: "Partnership Applications",
    description:
      "Organise submitted applications, review requirements and coordinate approval decisions.",
    icon: FileText,
  },
  {
    title: "Partner Verification",
    description:
      "Prepare verification workflows for partner identities, organisations and supporting records.",
    icon: BadgeCheck,
  },
  {
    title: "Proposals & Opportunities",
    description:
      "Manage partnership proposals, collaboration opportunities and business development discussions.",
    icon: Network,
  },
  {
    title: "Agreements & Contracts",
    description:
      "Organise partnership agreements, contract records, review stages and authorised documentation.",
    icon: FileSignature,
  },
  {
    title: "Partner Communications",
    description:
      "Coordinate official correspondence, partnership updates and important announcements.",
    icon: Mail,
  },
  {
    title: "Partnership Activities",
    description:
      "Monitor collaboration activities, project participation and recorded partner interactions.",
    icon: Handshake,
  },
  {
    title: "Partner Performance & Reports",
    description:
      "Prepare performance reviews, partnership summaries and business relationship reports.",
    icon: MessagesSquare,
  },
];

const governanceRules = [
  "Partnership applications must be reviewed by authorised personnel.",
  "Approval and rejection decisions must have traceable records.",
  "Contracts and confidential documents must have controlled access.",
  "Partnership performance reports must use verified information.",
];

export default function PartnershipManagementPage() {
  return (
    <main className="workspace-page">
      <header className="workspace-topbar">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          <span>Back to Executive Dashboard</span>
        </Link>

        <div className="workspace-brand">
          <span className="workspace-brand-mark">VX</span>
          <span>
            VANTAGE X
            <small>SUPER ADMINISTRATION</small>
          </span>
        </div>
      </header>

      <section className="workspace-hero">
        <div className="workspace-eyebrow">
          PARTNERSHIP PORTAL MANAGEMENT
        </div>

        <h1>Strategic Partnerships & Business Collaboration</h1>

        <p>
          A central administrative environment for managing business
          relationships, partnership applications, proposals, agreements,
          collaboration activities and partner performance across VANTAGE X
          GROUP LTD.
        </p>

        <div className="workspace-hero-tags">
          <span>
            <Handshake size={15} />
            Strategic collaboration
          </span>
          <span>
            <ShieldCheck size={15} />
            Controlled administration
          </span>
          <span>
            <CheckCircle2 size={15} />
            Traceable decisions
          </span>
        </div>
      </section>

      <section className="workspace-section">
        <div className="workspace-section-heading">
          <div>
            <span className="workspace-eyebrow">
              PARTNERSHIP MANAGEMENT DEPARTMENTS
            </span>
            <h2>Partnership Administration Centre</h2>
            <p>
              A structured overview of the major functions required to
              administer the VANTAGE X partnership ecosystem.
            </p>
          </div>
        </div>

        <div className="workspace-grid">
          {partnershipAreas.map((area) => {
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
                  <span>Workspace prepared</span>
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
          <span className="workspace-eyebrow">
            PARTNERSHIP GOVERNANCE
          </span>

          <h2>Trust, Accountability & Collaboration</h2>

          <p>
            The Partnership Management Centre is designed to support
            transparent business relationships and accountable administrative
            decisions. Live partner records and approval actions will only be
            enabled through verified integrations and appropriate permissions.
          </p>

          <ul>
            {governanceRules.map((rule) => (
              <li key={rule}>
                <CheckCircle2 size={16} />
                {rule}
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
