
import Link from "next/link";
import {
  Handshake,
  ArrowLeft,
  UserPlus,
  Building2,
  Users,
  FileText,
  ClipboardCheck,
  ShieldCheck,
  Fingerprint,
  Mail,
  Phone,
  MapPin,
  Globe,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  History,
  Database,
  LockKeyhole,
  FileCheck,
  Search,
  Network,
} from "lucide-react";

const registrationTypes = [
  {
    title: "Individual Partner",
    description:
      "Registration for individuals seeking professional, commercial or strategic collaboration.",
    icon: Users,
  },
  {
    title: "Registered Company",
    description:
      "Onboarding for incorporated businesses and registered corporate organisations.",
    icon: Building2,
  },
  {
    title: "Institutional Partner",
    description:
      "Registration for institutions, professional organisations and recognised bodies.",
    icon: Globe,
  },
  {
    title: "Development Partner",
    description:
      "Onboarding for property developers, construction organisations and development collaborators.",
    icon: Network,
  },
  {
    title: "Investment Partner",
    description:
      "Registration for proposed investment-related business relationships subject to due diligence.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Strategic Partner",
    description:
      "Onboarding for organisations and individuals entering strategic collaboration.",
    icon: Handshake,
  },
];

const onboardingStages = [
  "Registration request received",
  "Applicant information submitted",
  "Identity and organisation verification",
  "Supporting documents reviewed",
  "Business and partnership assessment",
  "Administrative approval",
  "Partner account creation",
  "Access permissions assigned",
  "Welcome communication issued",
  "Partner onboarding completed",
];

const registrationRequirements = [
  "Applicant identity information is provided.",
  "Official contact details are supplied.",
  "Organisation information is provided where applicable.",
  "The proposed partnership category is identified.",
  "Business objectives and intended collaboration are documented.",
  "Required supporting documents are submitted.",
  "Relevant identity and organisation checks are completed.",
  "Appropriate administrative approval is recorded.",
];

const proposedRegistrationFields = [
  "Registration reference number",
  "Applicant full name",
  "Organisation or registered business name",
  "Business registration reference, where applicable",
  "Partner category",
  "Business sector",
  "Official email address",
  "Telephone number",
  "Business address",
  "Country and operating location",
  "Representative or authorised contact",
  "Proposed collaboration objectives",
  "Supporting document references",
  "Verification status",
  "Assigned reviewing administrator",
  "Approval status",
  "Registration date",
];

const onboardingControls = [
  {
    title: "Identity Verification",
    description:
      "Establish procedures for verifying individual applicant identities.",
    icon: Fingerprint,
  },
  {
    title: "Organisation Verification",
    description:
      "Review relevant corporate and institutional information.",
    icon: Building2,
  },
  {
    title: "Document Review",
    description:
      "Organise the review of registration evidence and supporting records.",
    icon: FileCheck,
  },
  {
    title: "Duplicate Prevention",
    description:
      "Plan checks to identify duplicate partner registrations.",
    icon: Search,
  },
  {
    title: "Account Provisioning",
    description:
      "Create partner accounts only after the required approvals.",
    icon: UserPlus,
  },
  {
    title: "Access Protection",
    description:
      "Assign appropriate permissions and protect confidential information.",
    icon: LockKeyhole,
  },
];

const registrationStandards = [
  "Collect only information necessary for legitimate partnership administration.",
  "Protect personal and confidential business information.",
  "Verify registration documents before accepting relevant claims.",
  "Require appropriate approval before activating partner accounts.",
  "Keep registration and verification decisions traceable.",
  "Prevent unauthorised account creation and access.",
  "Provide clear communication throughout the onboarding process.",
  "Retain registration records according to approved policies.",
];

export default function PartnerRegistrationPage() {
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
            PARTNERSHIP MANAGEMENT / PARTNER REGISTRATION
          </div>

          <h1>Partner Registration &amp; Onboarding</h1>

          <p>
            A central administrative workspace for
            organising partner registration, applicant
            information, identity verification,
            organisational checks, supporting documents,
            account approval and structured onboarding
            across VANTAGE X GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Registration administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Verified and authorised partner onboarding</strong>

            <p>
              Partner registration must follow appropriate
              identity checks, organisational verification,
              document review and approval procedures.
              This workspace currently presents a proposed
              onboarding framework. It does not register
              real partners, create accounts or modify
              existing authentication records.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                REGISTRATION CATEGORIES
              </span>

              <h2>Partner registration types</h2>

              <p>
                Proposed registration categories for
                different partner relationships.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {registrationTypes.map((type) => {
              const Icon = type.icon;

              return (
                <article
                  className="management-card"
                  key={type.title}
                >
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{type.title}</h3>

                  <p>{type.description}</p>

                  <div className="card-bottom">
                    <span className="pending-dot" />
                    <span>Proposed category</span>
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
                ONBOARDING LIFECYCLE
              </span>

              <h2>Partner registration process</h2>

              <p>
                A proposed process for moving a partner
                from initial registration to an approved
                relationship.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {onboardingStages.map((stage, index) => (
              <div
                className="information-row"
                key={stage}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <CheckCircle2 size={17} />

                <span>{stage}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                REGISTRATION INFORMATION
              </span>

              <h2>Proposed registration record</h2>

              <p>
                Information fields to consider when
                implementing the verified partner
                registration system.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedRegistrationFields.map((field, index) => (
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
                VERIFICATION REQUIREMENTS
              </span>

              <h2>Registration assessment checklist</h2>

              <p>
                Proposed checks before a registration
                request can be considered for approval.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {registrationRequirements.map((requirement) => (
              <div
                className="information-row"
                key={requirement}
              >
                <ClipboardCheck size={17} />
                <span>{requirement}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                ONBOARDING CONTROLS
              </span>

              <h2>Partner registration capabilities</h2>

              <p>
                Planned capabilities for controlled
                registration and partner onboarding.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {onboardingControls.map((control) => {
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
                REGISTRATION GOVERNANCE
              </span>

              <h2>Partner onboarding standards</h2>

              <p>
                Principles for responsible partner
                registration and account administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {registrationStandards.map((standard) => (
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

          <h2>No live registration service connected</h2>

          <p>
            This workspace does not currently accept
            partner registrations, verify identities,
            upload documents, create accounts or assign
            permissions. A verified registration service,
            secure document storage, server-side
            authorisation and audit logging are required
            before operational onboarding can begin.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified registration integration.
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
