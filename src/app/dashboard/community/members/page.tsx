
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  UserCheck,
  UserPlus,
  UserCog,
  ShieldCheck,
  Search,
  Filter,
  FileText,
  ClipboardList,
  History,
  Clock3,
  CheckCircle2,
  LockKeyhole,
  Mail,
  Globe,
  Database,
  UserX,
  Activity,
  BadgeCheck,
  Eye,
} from "lucide-react";

const memberCategories = [
  {
    title: "Individual Members",
    description:
      "Personal community accounts belonging to individuals participating in the VANTAGE X Community.",
    icon: Users,
  },
  {
    title: "Verified Members",
    description:
      "Accounts that have completed the applicable identity or profile verification process.",
    icon: BadgeCheck,
  },
  {
    title: "Creators",
    description:
      "Members participating in content creation and creator-related community activities.",
    icon: UserCog,
  },
  {
    title: "Business Members",
    description:
      "Individuals and authorised representatives participating in business-related community activities.",
    icon: Globe,
  },
  {
    title: "Moderators",
    description:
      "Authorised community personnel responsible for assigned moderation activities.",
    icon: ShieldCheck,
  },
  {
    title: "Restricted Accounts",
    description:
      "Accounts subject to authorised restrictions following applicable review procedures.",
    icon: LockKeyhole,
  },
];

const memberStatuses = [
  {
    title: "Active",
    description:
      "An account permitted to participate according to its assigned permissions.",
  },
  {
    title: "Pending Verification",
    description:
      "An account awaiting the required verification process.",
  },
  {
    title: "Under Review",
    description:
      "An account undergoing an authorised administrative or safety review.",
  },
  {
    title: "Restricted",
    description:
      "An account with specific access or participation limitations.",
  },
  {
    title: "Suspended",
    description:
      "An account temporarily prevented from participating under an authorised decision.",
  },
  {
    title: "Deactivated",
    description:
      "An account that is no longer active on the platform.",
  },
];

const proposedMemberFields = [
  "Community member ID",
  "Linked identity ID",
  "Full name",
  "Unique username",
  "Registered email address",
  "Profile photograph reference",
  "Account registration date",
  "Account verification status",
  "Membership classification",
  "Assigned community roles",
  "Account status",
  "Profile privacy preferences",
  "Last recorded activity",
  "Relevant administrative history",
];

const memberTools = [
  {
    title: "Member Search",
    description:
      "Locate member records using authorised identifying information.",
    icon: Search,
  },
  {
    title: "Member Classification",
    description:
      "Organise member categories and account classifications.",
    icon: Filter,
  },
  {
    title: "Verification Review",
    description:
      "Structure verification checks and authorised review decisions.",
    icon: UserCheck,
  },
  {
    title: "Account Administration",
    description:
      "Organise proposed account status and profile administration procedures.",
    icon: UserCog,
  },
  {
    title: "Member History",
    description:
      "Maintain a traceable history of authorised administrative actions.",
    icon: History,
  },
  {
    title: "Member Reporting",
    description:
      "Prepare authorised reports about membership records and account classifications.",
    icon: FileText,
  },
];

const memberProtectionRules = [
  "Only authorised administrators should access confidential member records.",
  "Member information should only be used for legitimate platform administration.",
  "Account restrictions should follow documented review and approval procedures.",
  "Verification information should be protected against unauthorised disclosure.",
  "Sensitive member information should not be exposed in public reports.",
  "Administrative actions should have traceable audit records.",
  "Member identity and account permissions should be handled separately.",
  "Existing Community authentication and identity records must be preserved.",
];

export default function CommunityMembersPage() {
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
            COMMUNITY MANAGEMENT / MEMBER ADMINISTRATION
          </div>

          <h1>Community Member Management</h1>

          <p>
            A central administrative workspace designed
            to organise VANTAGE X Community membership,
            account classifications, member verification,
            profile administration, membership status,
            account history and member protection.
          </p>

          <div className="workspace-status">
            <span />
            Member administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Member identity and privacy protection</strong>

            <p>
              Community member records must be handled
              through authorised access. This workspace
              is a proposed administrative structure.
              It does not currently retrieve, edit,
              suspend, delete or verify actual member
              accounts. Existing Community identities,
              authentication and database records must
              remain preserved.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                MEMBERSHIP CLASSIFICATION
              </span>

              <h2>Member categories</h2>

              <p>
                Proposed classifications for organising
                different types of Community participants.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {memberCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  className="management-card"
                  key={category.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Proposed classification</span>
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
                ACCOUNT STATUS
              </span>

              <h2>Membership status framework</h2>

              <p>
                Proposed account status classifications
                for administrative oversight.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {memberStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <UserCheck size={18} />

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
                MEMBER RECORD STRUCTURE
              </span>

              <h2>Proposed member information</h2>

              <p>
                The information categories that may be
                displayed to appropriately authorised
                administrators.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedMemberFields.map((field, index) => (
              <div
                className="information-row"
                key={field}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileText size={17} />
                <span>{field}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ADMINISTRATIVE CAPABILITIES
              </span>

              <h2>Planned member management tools</h2>

              <p>
                Capabilities intended for future
                authorised member administration.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {memberTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <article
                  className="management-card"
                  key={tool.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{tool.title}</h3>

                  <p>{tool.description}</p>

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
                MEMBER GOVERNANCE
              </span>

              <h2>Member protection standards</h2>

              <p>
                Principles for responsible handling of
                membership information and account actions.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {memberProtectionRules.map((rule) => (
              <div
                className="information-row"
                key={rule}
              >
                <ShieldCheck size={17} />
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live member records connected</h2>

          <p>
            Member search, account verification,
            profile updates, status changes, restrictions
            and membership reports are not yet connected
            to the Community database. Future integration
            must respect existing identity relationships,
            database policies and administrator permissions.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified member data integration.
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
      
