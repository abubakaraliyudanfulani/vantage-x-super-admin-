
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

const securityAreas = [
  {
    title: "Administrator Access",
    description:
      "Organise authorised administrator accounts and access responsibilities.",
    icon: UserCog,
  },
  {
    title: "Role-Based Permissions",
    description:
      "Structure administrative roles and permissions according to assigned responsibilities.",
    icon: Users,
  },
  {
    title: "Authentication Security",
    description:
      "Plan secure authentication requirements for authorised Community access.",
    icon: KeyRound,
  },
  {
    title: "Multi-Factor Authentication",
    description:
      "Support additional identity verification for accounts where required.",
    icon: Fingerprint,
  },
  {
    title: "Account Protection",
    description:
      "Organise account security procedures and protective controls.",
    icon: LockKeyhole,
  },
  {
    title: "Security Monitoring",
    description:
      "Structure authorised monitoring of security events and potential risks.",
    icon: ShieldAlert,
  },
  {
    title: "Permission Reviews",
    description:
      "Review access assignments and confirm that permissions remain appropriate.",
    icon: ClipboardList,
  },
  {
    title: "Session Management",
    description:
      "Define proposed session protection and account access procedures.",
    icon: Monitor,
  },
  {
    title: "Security Auditing",
    description:
      "Maintain traceable records of relevant security and administrative events.",
    icon: History,
  },
  {
    title: "Access Recovery",
    description:
      "Structure controlled account recovery and administrator verification procedures.",
    icon: RefreshCw,
  },
  {
    title: "Security Policies",
    description:
      "Organise platform security standards and administrative requirements.",
    icon: FileCheck,
  },
  {
    title: "Platform Access Governance",
    description:
      "Coordinate Community access with the wider VANTAGE X identity and permission model.",
    icon: Network,
  },
];

const proposedRoles = [
  {
    title: "Super Administrator",
    description:
      "Highest authorised administrative level, subject to verified corporate approval.",
  },
  {
    title: "Community Administrator",
    description:
      "Manages approved Community operational responsibilities.",
  },
  {
    title: "Moderator",
    description:
      "Handles assigned content moderation and community safety responsibilities.",
  },
  {
    title: "Creator",
    description:
      "Uses approved creator capabilities within the Community platform.",
  },
  {
    title: "Member",
    description:
      "Participates in Community activities according to member permissions.",
  },
];

const securityControls = [
  {
    title: "Access Verification",
    description:
      "Verify identity and permissions before protected administrative actions.",
    icon: ShieldCheck,
  },
  {
    title: "Permission Enforcement",
    description:
      "Apply access restrictions at the server and database levels.",
    icon: LockKeyhole,
  },
  {
    title: "Security Event History",
    description:
      "Record significant security events for authorised review.",
    icon: History,
  },
  {
    title: "Administrator Review",
    description:
      "Review privileged accounts and their assigned responsibilities.",
    icon: UserCheck,
  },
  {
    title: "Sensitive Action Approval",
    description:
      "Require appropriate approval for high-impact administrative operations.",
    icon: CheckCircle2,
  },
  {
    title: "Security Configuration",
    description:
      "Manage approved security requirements through verified integrations.",
    icon: Settings,
  },
];

const securityStandards = [
  "Apply the principle of least privilege to every administrative account.",
  "Never expose service-role keys or sensitive credentials in browser code.",
  "Enforce permissions on trusted server and database layers.",
  "Require stronger verification for sensitive administrative operations.",
  "Protect account recovery and authentication procedures.",
  "Maintain traceable records of privileged administrative actions.",
  "Review administrator access regularly.",
  "Protect private member information and confidential records.",
  "Do not disable existing security controls without authorised review.",
  "Investigate security concerns through documented procedures.",
];

const permissionExamples = [
  "View member records",
  "Manage member accounts",
  "Review content reports",
  "Moderate community content",
  "Manage creator accounts",
  "Publish official announcements",
  "Review analytics",
  "Manage administrator accounts",
  "Review security events",
  "Configure approved platform settings",
];

export default function CommunitySecurityPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/community"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Community Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            COMMUNITY MANAGEMENT / SECURITY GOVERNANCE
          </div>

          <h1>Security &amp; Permissions</h1>

          <p>
            The security administration framework for
            VANTAGE X COMMUNITY. Organise administrator
            access, role-based permissions, authentication
            protection, security monitoring, access reviews
            and accountable administrative controls.
          </p>

          <div className="workspace-status">
            <span />
            Security administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Security without disrupting existing systems</strong>

            <p>
              This workspace is a proposed administration
              framework. It does not modify existing
              authentication, Supabase policies, roles,
              permissions or Community database records.
              Existing security controls must remain intact
              until any future integration is verified and
              authorised.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                SECURITY DEPARTMENTS
              </span>

              <h2>Security administration areas</h2>

              <p>
                Twelve proposed areas for Community
                security and access governance.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {securityAreas.map((area) => {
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
                ACCESS GOVERNANCE
              </span>

              <h2>Proposed administrative roles</h2>

              <p>
                Illustrative role categories for the
                Community permission framework. These
                do not change existing role assignments.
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

                <UserCog size={18} />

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
                PERMISSION STRUCTURE
              </span>

              <h2>Examples of controlled permissions</h2>

              <p>
                Actions that may require distinct permissions
                rather than unrestricted administrator access.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {permissionExamples.map((permission, index) => (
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

              <h2>Planned security capabilities</h2>

              <p>
                Proposed controls for protecting the
                Community and its administrative operations.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {securityControls.map((control) => {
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
                SECURITY STANDARDS
              </span>

              <h2>Protection and accountability principles</h2>

              <p>
                Requirements for responsible security
                administration across the platform.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {securityStandards.map((standard) => (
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

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                SECURITY ASSURANCE
              </span>

              <h2>Administrative protection objectives</h2>

              <p>
                The intended outcomes of the Community
                security administration framework.
              </p>
            </div>
          </div>

          <div className="information-panel">
            <div className="information-row">
              <LockKeyhole size={18} />
              <div>
                <strong>Protect platform access</strong>
                <p>
                  Ensure protected functions are available
                  only to authorised users.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Eye size={18} />
              <div>
                <strong>Improve security visibility</strong>
                <p>
                  Support authorised review of relevant
                  security and access events.
                </p>
              </div>
            </div>

            <div className="information-row">
              <ShieldQuestion size={18} />
              <div>
                <strong>Support security investigations</strong>
                <p>
                  Provide a structured framework for
                  reviewing potential security concerns.
                </p>
              </div>
            </div>

            <div className="information-row">
              <Database size={18} />
              <div>
                <strong>Preserve existing data protection</strong>
                <p>
                  Respect current database permissions,
                  authentication and privacy controls.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live security integration</h2>

          <p>
            Administrator management, permission
            assignments, MFA administration, session
            controls, security event monitoring and
            audit reporting are not connected to this
            workspace. Future implementation must use
            verified platform schemas and enforce
            permissions on trusted server and database layers.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified security integration.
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
