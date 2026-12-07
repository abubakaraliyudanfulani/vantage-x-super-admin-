
import Link from "next/link";
import {
  ArrowLeft,
  Workflow,
  Zap,
  UserPlus,
  BriefcaseBusiness,
  Users,
  Handshake,
  CreditCard,
  Bell,
  FileText,
  ShieldCheck,
  Clock3,
  Settings,
  Activity,
  GitBranch,
  ListChecks,
  RefreshCw,
} from "lucide-react";

const workflowAreas = [
  {
    title: "Registration Automation",
    description:
      "Plan automated workflows for new account registrations, verification and administrator notifications.",
    icon: UserPlus,
  },
  {
    title: "Investor Application Workflows",
    description:
      "Coordinate application submission, review assignments, status updates and approval procedures.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Client Service Automation",
    description:
      "Organise client enquiry routing, service requests, follow-ups and support assignments.",
    icon: Users,
  },
  {
    title: "Partnership Workflows",
    description:
      "Coordinate partnership applications, proposal reviews, agreements and approval stages.",
    icon: Handshake,
  },
  {
    title: "Payment Reminders",
    description:
      "Plan authorised reminders for invoices, outstanding payments and payment-status updates.",
    icon: CreditCard,
  },
  {
    title: "Community Moderation Workflows",
    description:
      "Organise reports, moderation queues, escalation procedures and administrator reviews.",
    icon: ShieldCheck,
  },
  {
    title: "Notification Automation",
    description:
      "Define future rules for sending approved notifications when specific platform events occur.",
    icon: Bell,
  },
  {
    title: "Scheduled Reporting",
    description:
      "Plan recurring operational, financial and executive reports for authorised recipients.",
    icon: FileText,
  },
  {
    title: "Administrative Task Assignment",
    description:
      "Organise responsibilities, deadlines, ownership and progress tracking for administrative teams.",
    icon: ListChecks,
  },
  {
    title: "Approval Management",
    description:
      "Establish controlled approval stages for sensitive requests and important organisational actions.",
    icon: GitBranch,
  },
  {
    title: "Automation Monitoring",
    description:
      "Provide a future monitoring centre for workflow execution, failures, delays and operational outcomes.",
    icon: Activity,
  },
  {
    title: "Workflow History",
    description:
      "Maintain traceable records of automation activity, configuration changes and execution results.",
    icon: RefreshCw,
  },
];

const workflowPrinciples = [
  "Every workflow must have a clearly defined purpose and authorised owner.",
  "Sensitive operations must require the appropriate human approval.",
  "Automation must respect existing platform permissions and security policies.",
  "Failed or interrupted workflows must be visible to authorised administrators.",
  "Important executions and configuration changes must be recorded.",
  "Administrators must be able to review, pause or disable authorised workflows.",
];

export default function AutomationPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          Back to Executive Dashboard
        </Link>

        <section className="workspace-hero">
          <div className="workspace-hero-icon">
            <Workflow size={27} />
          </div>

          <p className="workspace-eyebrow">
            CENTRAL ADMINISTRATION / OPERATIONAL AUTOMATION
          </p>

          <h1>Automation & Workflow Management</h1>

          <p className="workspace-description">
            A central operational environment for designing, coordinating
            and monitoring authorised business workflows across the VANTAGE X
            organisation and its connected digital platforms.
          </p>

          <div className="workspace-meta">
            <span>
              <Zap size={15} />
              Workflow infrastructure
            </span>
            <span>
              <ShieldCheck size={15} />
              Human-controlled processes
            </span>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">AUTOMATION OPERATIONS</p>
              <h2>Workflow management areas</h2>
              <p>
                The planned automation capabilities for coordinating
                organisational activities and administrative responsibilities.
              </p>
            </div>
          </div>

          <div className="workspace-grid">
            {workflowAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article className="workspace-card" key={area.title}>
                  <div className="workspace-card-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  <div className="workspace-card-footer">
                    <span>Planned capability</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">PROCESS MANAGEMENT</p>
              <h2>Workflow lifecycle</h2>
              <p>
                A controlled process for introducing and managing future
                automations.
              </p>
            </div>
          </div>

          <div className="workspace-grid workspace-grid-compact">
            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Settings size={21} />
              </div>
              <h3>Define</h3>
              <p>
                Establish the purpose, trigger, responsible team and
                permissions for each workflow.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <ShieldCheck size={21} />
              </div>
              <h3>Review & Authorise</h3>
              <p>
                Verify workflow rules, access restrictions and approval
                requirements before activation.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Zap size={21} />
              </div>
              <h3>Execute</h3>
              <p>
                Run approved processes through secure and verified
                integrations.
              </p>
            </article>

            <article className="workspace-card">
              <div className="workspace-card-icon">
                <Clock3 size={21} />
              </div>
              <h3>Monitor & Improve</h3>
              <p>
                Review execution results, failures, history and opportunities
                for improvement.
              </p>
            </article>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">SECURITY & GOVERNANCE</p>
              <h2>Automation control standards</h2>
              <p>
                Efficiency must never come at the expense of security,
                accountability or responsible administration.
              </p>
            </div>
          </div>

          <div className="workspace-policy">
            {workflowPrinciples.map((principle, index) => (
              <div className="workspace-policy-item" key={principle}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{principle}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-notice">
          <div className="workspace-notice-icon">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3>Automation integration status</h3>
            <p>
              This workspace currently provides the administrative structure
              and planned workflow capabilities. No automation rules are
              active, no scheduled tasks are running and no external
              integrations have been activated through this page. Live
              automation will require verified integrations, permission
              checks, execution monitoring and appropriate approval controls.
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
