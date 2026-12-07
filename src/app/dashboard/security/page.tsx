
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Activity,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  Monitor,
  Shield,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

const securityAreas = [
  {
    title: "Security Overview",
    description:
      "Prepare a central view of security posture, important alerts and recorded security events.",
    icon: ShieldCheck,
  },
  {
    title: "Multi-Factor Authentication",
    description:
      "Oversee MFA requirements and authentication protection for authorised administrator accounts.",
    icon: Fingerprint,
  },
  {
    title: "Login Monitoring",
    description:
      "Review available authentication activity, login history and unusual access patterns.",
    icon: Monitor,
  },
  {
    title: "Suspicious Activity",
    description:
      "Prepare workflows for reviewing unusual behaviour, potentially compromised accounts and security concerns.",
    icon: ShieldAlert,
  },
  {
    title: "Session Management",
    description:
      "Review authorised session information and plan controlled session revocation workflows.",
    icon: Activity,
  },
  {
    title: "Security Alerts",
    description:
      "Organise security notifications, incident warnings and administrator response records.",
    icon: AlertTriangle,
  },
  {
    title: "Access Protection",
    description:
      "Coordinate access policies, permission reviews and protected administrative resources.",
    icon: LockKeyhole,
  },
  {
    title: "Security Audit Trails",
    description:
      "Review traceable records of important security events and authorised administrative actions.",
    icon: ClipboardCheck,
  },
  {
    title: "Credential Protection",
    description:
      "Establish secure authentication practices and protection for sensitive access credentials.",
    icon: KeyRound,
  },
  {
    title: "Security Incidents",
    description:
      "Organise incident reports, investigation records, response activities and resolution histories.",
    icon: Shield,
  },
];

const securityPrinciples = [
  "Administrator accounts should use strong authentication and MFA.",
  "Security-sensitive operations must be authorised server-side.",
  "Important access and security events must be traceable.",
  "Session revocation and account restrictions must use controlled workflows.",
  "Security credentials and private keys must never be exposed in browser code.",
  "Incident response must preserve relevant records for investigation.",
];

export default function SecurityManagementPage() {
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
          SECURITY & PROTECTION
        </div>

        <h1>Enterprise Security & Protection Centre</h1>

        <p>
          A central security administration environment designed to support
          authentication protection, administrator security, login monitoring,
          suspicious activity review, session oversight, security alerts,
          incident management and audit accountability across VANTAGE X
          GROUP LTD.
        </p>

        <div className="workspace-hero-tags">
          <span>
            <ShieldCheck size={15} />
            Enterprise protection
          </span>
          <span>
            <Fingerprint size={15} />
            Identity security
          </span>
          <span>
            <LockKeyhole size={15} />
            Controlled access
          </span>
        </div>
      </section>

      <section className="workspace-section">
        <div className="workspace-section-heading">
          <div>
            <span className="workspace-eyebrow">
              SECURITY ADMINISTRATION DEPARTMENTS
            </span>
            <h2>Security Operations Centre</h2>
            <p>
              A structured overview of the security functions planned for
              centralised protection and monitoring.
            </p>
          </div>
        </div>

        <div className="workspace-grid">
          {securityAreas.map((area) => {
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
            SECURITY GOVERNANCE & ASSURANCE
          </span>

          <h2>Protection Through Prevention & Accountability</h2>

          <p>
            This initial workspace establishes the security administration
            structure. It does not yet perform live threat detection, revoke
            sessions or change authentication settings. Those capabilities
            will require verified integrations, server-side controls,
            appropriate permissions and carefully tested security workflows.
          </p>

          <ul>
            {securityPrinciples.map((principle) => (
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
