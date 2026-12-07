
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  KeyRound,
  LockKeyhole,
  Shield,
  ShieldCheck,
  UserCheck,
  UserCog,
  UserPlus,
  Users,
} from "lucide-react";

const administrationAreas = [
  {
    title: "User Directory",
    description:
      "Prepare a central view of registered users across authorised VANTAGE X platforms.",
    icon: Users,
  },
  {
    title: "Administrator Accounts",
    description:
      "Oversee authorised administrative accounts and their assigned responsibilities.",
    icon: UserCog,
  },
  {
    title: "Role Management",
    description:
      "Organise administrative roles such as CEO, manager and authorised staff.",
    icon: Shield,
  },
  {
    title: "Permissions Management",
    description:
      "Define controlled access to platform features according to approved responsibilities.",
    icon: KeyRound,
  },
  {
    title: "Account Activation & Restrictions",
    description:
      "Prepare workflows for account activation, suspension and other authorised restrictions.",
    icon: LockKeyhole,
  },
  {
    title: "User Registration Records",
    description:
      "Review verified registration information and account creation histories.",
    icon: UserPlus,
  },
  {
    title: "Access Review",
    description:
      "Review platform memberships, assigned permissions and administrator access.",
    icon: UserCheck,
  },
  {
    title: "Administrative Activity",
    description:
      "Track important administrator actions and changes through authorised audit records.",
    icon: ShieldCheck,
  },
];

const accessPrinciples = [
  "Every administrator must have an individually assigned account.",
  "Administrative permissions must follow the principle of least privilege.",
  "Sensitive account restrictions require appropriate authorisation.",
  "Role and permission changes must be recorded and traceable.",
  "Unauthorised users must never gain access to protected administration functions.",
];

export default function UserManagementPage() {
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
          USER & ADMINISTRATOR MANAGEMENT
        </div>

        <h1>Identity, Access & Administrative Control</h1>

        <p>
          A central administration environment designed to oversee user
          accounts, administrator profiles, roles, permissions, platform
          memberships, account restrictions and administrative activity
          across the VANTAGE X ecosystem.
        </p>

        <div className="workspace-hero-tags">
          <span>
            <Users size={15} />
            Identity administration
          </span>
          <span>
            <ShieldCheck size={15} />
            Access governance
          </span>
          <span>
            <KeyRound size={15} />
            Permission control
          </span>
        </div>
      </section>

      <section className="workspace-section">
        <div className="workspace-section-heading">
          <div>
            <span className="workspace-eyebrow">
              IDENTITY & ACCESS DEPARTMENTS
            </span>
            <h2>User Administration Centre</h2>
            <p>
              A structured overview of the identity and access management
              capabilities planned for authorised administrators.
            </p>
          </div>
        </div>

        <div className="workspace-grid">
          {administrationAreas.map((area) => {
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
            IDENTITY SECURITY & GOVERNANCE
          </span>

          <h2>Secure Access, Clear Responsibilities</h2>

          <p>
            This workspace establishes the planned administrative structure
            for user and administrator management. It does not currently
            modify accounts, change permissions or suspend users. Such
            operations will require verified integrations, server-side
            authorisation and appropriate safeguards.
          </p>

          <ul>
            {accessPrinciples.map((principle) => (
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
