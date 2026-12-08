
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
  KeyRound,
  Users,
  UserCheck,
  UserX,
  Fingerprint,
  ShieldAlert,
  Settings,
  Eye,
  History,
  CheckCircle2,
  ClipboardList,
  Database,
  Clock3,
  Smartphone,
  Monitor,
  Globe,
  FileText,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

const accessAreas = [
  {
    title: "Client Account Access",
    description:
      "Organise client account access and authorised account permissions.",
    icon: Users,
  },
  {
    title: "Account Activation",
    description:
      "Structure authorised client account activation and verification procedures.",
    icon: UserCheck,
  },
  {
    title: "Account Suspension",
    description:
      "Provide a controlled framework for reviewing and administering account restrictions.",
    icon: UserX,
  },
  {
    title: "Permission Management",
    description:
      "Define the access levels available to clients across approved platform services.",
    icon: KeyRound,
  },
  {
    title: "Security Administration",
    description:
      "Organise account protection policies and security administration procedures.",
    icon: ShieldCheck,
  },
  {
    title: "Authentication Controls",
    description:
      "Plan secure authentication and identity verification requirements.",
    icon: Fingerprint,
  },
  {
    title: "Session Administration",
    description:
      "Structure authorised session review and account session management.",
    icon: Monitor,
  },
  {
    title: "Access Audit History",
    description:
      "Maintain a traceable structure for account access and permission changes.",
    icon: History,
  },
];

const proposedAccessRoles = [
  {
    title: "Standard Client",
    description:
      "Access to approved client portal services and personal account information.",
  },
  {
    title: "Verified Client",
    description:
      "Access to additional services available after the required verification process.",
  },
  {
    title: "Corporate Client",
    description:
      "Approved organisational access subject to verified corporate representation.",
  },
  {
    title: "Restricted Client",
    description:
      "Limited access according to an authorised account review or restriction decision.",
  },
];

const accessStatuses = [
  "Pending verification",
  "Active",
  "Temporarily restricted",
  "Suspended",
  "Deactivated",
  "Pending reactivation",
];

const securityControls = [
  "Verify account identity through approved authentication procedures.",
  "Apply the principle of least privilege to client permissions.",
  "Protect authentication credentials and sensitive account information.",
  "Use appropriate session security and expiry controls.",
  "Require additional verification for sensitive account actions where appropriate.",
  "Record authorised changes to account access and permissions.",
  "Review unusual access events through approved security procedures.",
  "Preserve shared authentication services and existing platform access.",
];

const futureCapabilities = [
  {
    title: "Access Review",
    description:
      "Introduce an authorised interface for reviewing client account permissions.",
    icon: Eye,
  },
  {
    title: "Account Status Control",
    description:
      "Provide approved account status administration with appropriate safeguards.",
    icon: Settings,
  },
  {
    title: "Session Review",
    description:
      "Review verified session records and available security information.",
    icon: Monitor,
  },
  {
    title: "Security Notifications",
    description:
      "Organise security notifications from connected and verified services.",
    icon: ShieldAlert,
  },
  {
    title: "Permission Audit",
    description:
      "Maintain an audit history of authorised permission changes.",
    icon: ClipboardList,
  },
  {
    title: "Account Recovery",
    description:
      "Integrate approved account recovery and identity verification procedures.",
    icon: RefreshCw,
  },
];

const accessAuditEvents = [
  "Client account activated",
  "Client account restricted",
  "Client account reactivated",
  "Permission assigned",
  "Permission updated",
  "Authentication method changed",
  "Security review completed",
  "Account recovery initiated",
  "Administrative access decision recorded",
];

export default function ClientAccessPage() {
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
            CLIENT MANAGEMENT / ACCESS & SECURITY
          </div>

          <h1>Client Access &amp; Permissions</h1>

          <p>
            A central administrative security workspace
            designed to organise client account access,
            permissions, authentication controls, account
            restrictions, session administration and
            access audit procedures across VANTAGE X
            GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Access administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Security, privacy and controlled access</strong>

            <p>
              Account access changes must be authorised,
              traceable and consistent with the existing
              authentication and permission systems.
              This workspace currently provides a proposed
              administrative structure only. It does not
              activate, suspend, restrict or modify any
              existing client account.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ACCESS ADMINISTRATION
              </span>

              <h2>Access management areas</h2>

              <p>
                Planned controls for responsible client
                account access administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {accessAreas.map((area) => {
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
                PROPOSED ACCESS CLASSIFICATION
              </span>

              <h2>Client access categories</h2>

              <p>
                Illustrative access classifications.
                These are not existing database roles
                or confirmed permission assignments.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {proposedAccessRoles.map((role) => (
              <article
                className="management-card"
                key={role.title}
              >
                <div className="area-icon">
                  <Users size={22} />
                </div>

                <h3>{role.title}</h3>

                <p>{role.description}</p>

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
                ACCOUNT STATUS
              </span>

              <h2>Proposed account access statuses</h2>

              <p>
                Suggested classifications for future
                account access administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {accessStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <LockKeyhole size={17} />

                <span>{status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ACCESS AUDIT
              </span>

              <h2>Proposed access audit events</h2>

              <p>
                Illustrative events for future access
                administration records.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {accessAuditEvents.map((event, index) => (
              <div
                className="information-row"
                key={event}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <History size={17} />

                <span>{event}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE SECURITY TOOLS
              </span>

              <h2>Planned access capabilities</h2>

              <p>
                Capabilities to be considered after
                existing authentication and permission
                systems have been verified.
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
                SECURITY GOVERNANCE
              </span>

              <h2>Access protection standards</h2>

              <p>
                Principles for secure client access
                and permission administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {securityControls.map((control) => (
              <div
                className="information-row"
                key={control}
              >
                <CheckCircle2 size={17} />
                <span>{control}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live access administration connected</h2>

          <p>
            This workspace is not yet connected to
            verified client permission records or
            account security administration services.
            Existing authentication systems and client
            access arrangements remain untouched.
            Future integration must preserve shared
            identity services, respect existing
            permissions and enforce server-side
            authorisation.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Awaiting verified access integration.</span>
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
