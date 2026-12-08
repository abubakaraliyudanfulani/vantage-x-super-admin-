
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
  KeyRound,
  Users,
  UserCheck,
  ShieldAlert,
  Settings,
  History,
  CheckCircle2,
  ClipboardList,
  Database,
  Clock3,
  Monitor,
  RefreshCw,
  Fingerprint,
  FileCheck,
  Eye,
  UserCog,
  Network,
  ShieldQuestion,
} from "lucide-react";

const accessAreas = [
  {
    title: "Partner Account Access",
    description:
      "Organise access to partnership services according to approved account status and permissions.",
    icon: Users,
  },
  {
    title: "Administrator Access",
    description:
      "Structure access for internal administrators responsible for partnership operations.",
    icon: UserCog,
  },
  {
    title: "Role Management",
    description:
      "Define proposed access roles and their authorised responsibilities.",
    icon: ShieldCheck,
  },
  {
    title: "Permission Management",
    description:
      "Organise permissions for accessing specific partnership features and records.",
    icon: KeyRound,
  },
  {
    title: "Account Verification",
    description:
      "Structure identity and account verification requirements.",
    icon: UserCheck,
  },
  {
    title: "Access Restrictions",
    description:
      "Define controls for suspended, restricted or inactive accounts.",
    icon: LockKeyhole,
  },
  {
    title: "Security Review",
    description:
      "Organise access-related security reviews and administrative decisions.",
    icon: ShieldAlert,
  },
  {
    title: "Access Audit History",
    description:
      "Maintain a proposed history of important access and permission changes.",
    icon: History,
  },
];

const proposedRoles = [
  {
    title: "Partnership Administrator",
    description:
      "Manages authorised partnership administration and operational records.",
  },
  {
    title: "Partnership Manager",
    description:
      "Oversees approved partnership relationships and assigned responsibilities.",
  },
  {
    title: "Partnership Finance Officer",
    description:
      "Accesses authorised partnership financial records and review functions.",
  },
  {
    title: "Partnership Documentation Officer",
    description:
      "Manages authorised document review and recordkeeping responsibilities.",
  },
  {
    title: "Partnership Reviewer",
    description:
      "Reviews assigned applications, records and partnership activities.",
  },
  {
    title: "Partner Account Holder",
    description:
      "Accesses permitted partner-facing services and personal organisational records.",
  },
  {
    title: "Read-only Auditor",
    description:
      "Reviews specifically authorised records without operational editing privileges.",
  },
];

const proposedAccessStatuses = [
  {
    title: "Active",
    description: "The account has an approved and currently valid access status.",
  },
  {
    title: "Pending Verification",
    description: "Required identity or account checks are incomplete.",
  },
  {
    title: "Pending Approval",
    description: "An authorised administrator must approve the requested access.",
  },
  {
    title: "Restricted",
    description: "Some access privileges have been limited.",
  },
  {
    title: "Suspended",
    description: "Access has been temporarily disabled through an authorised process.",
  },
  {
    title: "Revoked",
    description: "Previously granted access has been withdrawn.",
  },
];

const proposedPermissions = [
  "View assigned partner profiles",
  "Review partnership applications",
  "Manage approved partner records",
  "Access assigned partnership projects",
  "Review partnership agreements",
  "Access authorised financial records",
  "Review and manage partnership documents",
  "Manage approved partner communications",
  "View partnership performance reports",
  "Review authorised activity records",
  "Manage partner access requests",
  "Administer approved partnership settings",
];

const accessControls = [
  {
    title: "Role-Based Access",
    description:
      "Assign permissions according to approved roles and operational responsibilities.",
    icon: ShieldCheck,
  },
  {
    title: "Permission Verification",
    description:
      "Verify access rights before allowing sensitive administrative operations.",
    icon: CheckCircle2,
  },
  {
    title: "Access Review",
    description:
      "Support periodic reviews of active accounts and assigned permissions.",
    icon: ClipboardList,
  },
  {
    title: "Session Protection",
    description:
      "Organise secure session policies and relevant authentication controls.",
    icon: Monitor,
  },
  {
    title: "Access History",
    description:
      "Maintain traceable records of access grants, changes and revocations.",
    icon: History,
  },
  {
    title: "Security Escalation",
    description:
      "Structure the review of unusual access requests and potential security concerns.",
    icon: ShieldQuestion,
  },
];

const accessStandards = [
  "Grant access according to verified business responsibilities.",
  "Apply the principle of least privilege.",
  "Separate sensitive financial and administrative permissions.",
  "Require appropriate approval for privileged access.",
  "Review access rights periodically.",
  "Revoke access when authorisation is withdrawn.",
  "Protect authentication credentials and session information.",
  "Require stronger authentication for privileged accounts where supported.",
  "Record important access and permission changes.",
  "Prevent unauthorised privilege escalation.",
  "Maintain appropriate separation of duties.",
  "Protect partner information from unauthorised disclosure.",
];

export default function PartnershipAccessPage() {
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
            PARTNERSHIP MANAGEMENT / ACCESS &amp; PERMISSIONS
          </div>

          <h1>Partner Access &amp; Permissions</h1>

          <p>
            A central access administration workspace
            designed to organise partner account access,
            internal administrative roles, permissions,
            account verification, access restrictions,
            security reviews and access history across
            the VANTAGE X partnership network.
          </p>

          <div className="workspace-status">
            <span />
            Access administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Controlled access and least privilege</strong>

            <p>
              Every account should receive only the
              permissions required for its authorised
              responsibilities. Sensitive operations
              require appropriate verification, approval
              and audit records. The roles and permissions
              described here are proposed structures;
              this page does not modify existing Supabase
              roles or permissions.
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
                Proposed departments for managing partner
                and administrator access.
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
                ROLE CLASSIFICATION
              </span>

              <h2>Proposed partnership access roles</h2>

              <p>
                Suggested roles for organising
                responsibilities and access boundaries.
                These are not automatically assigned roles.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedRoles.map((role, index) => (
              <div
                className="information-row"
                key={role.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <UserCog size={17} />

                <div>
                  <strong>{role.title}</strong>
                  <p>{role.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ACCOUNT STATUS
              </span>

              <h2>Proposed access statuses</h2>

              <p>
                A structured classification for partner
                account access and administrative review.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedAccessStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <LockKeyhole size={17} />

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
                PERMISSION CLASSIFICATION
              </span>

              <h2>Proposed permission categories</h2>

              <p>
                Examples of operational permissions that
                may be assigned to authorised roles.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedPermissions.map((permission, index) => (
              <div
                className="information-row"
                key={permission}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <KeyRound size={17} />
                <span>{permission}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                SECURITY CONTROLS
              </span>

              <h2>Planned access protection tools</h2>

              <p>
                Future controls for managing authorised
                access and permission changes.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {accessControls.map((control) => {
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
                ACCESS GOVERNANCE
              </span>

              <h2>Security and permission standards</h2>

              <p>
                Principles for protecting partnership
                accounts and confidential business information.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {accessStandards.map((standard) => (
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

          <h2>No live access administration connected</h2>

          <p>
            This workspace does not currently create
            partner accounts, assign roles, change
            permissions, suspend accounts or modify
            authentication settings. Operational access
            management requires verified authorisation,
            secure integration and carefully tested
            permission controls.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified access management integration.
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
