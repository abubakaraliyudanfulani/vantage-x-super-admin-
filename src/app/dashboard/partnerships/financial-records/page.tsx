
import Link from "next/link";
import {
  ArrowLeft,
  Wallet,
  Receipt,
  CreditCard,
  Banknote,
  FileText,
  ShieldCheck,
  ClipboardList,
  History,
  Clock3,
  CheckCircle2,
  AlertCircle,
  CircleDollarSign,
  LockKeyhole,
  Database,
  FileCheck,
  Landmark,
  ChartNoAxesCombined,
  BriefcaseBusiness,
  Handshake,
  Calculator,
} from "lucide-react";

const financialAreas = [
  {
    title: "Partner Contributions",
    description:
      "Organise documented financial contributions made under approved partnership arrangements.",
    icon: Wallet,
  },
  {
    title: "Payment Records",
    description:
      "Structure references for verified payments and associated financial documentation.",
    icon: CreditCard,
  },
  {
    title: "Financial Obligations",
    description:
      "Record proposed arrangements for approved financial responsibilities between parties.",
    icon: Receipt,
  },
  {
    title: "Revenue Sharing",
    description:
      "Organise documented revenue-sharing arrangements where applicable to approved agreements.",
    icon: CircleDollarSign,
  },
  {
    title: "Financial Reconciliation",
    description:
      "Structure the review and reconciliation of verified partnership financial records.",
    icon: Calculator,
  },
  {
    title: "Financial Reports",
    description:
      "Prepare a framework for financial summaries and authorised reporting.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Banking References",
    description:
      "Organise authorised banking and transaction reference documentation without exposing sensitive credentials.",
    icon: Landmark,
  },
  {
    title: "Financial Agreements",
    description:
      "Associate financial records with relevant approved partnership agreements.",
    icon: Handshake,
  },
];

const transactionCategories = [
  {
    title: "Capital Contributions",
    description: "Documented partner contributions towards approved initiatives.",
  },
  {
    title: "Project Funding",
    description: "Verified funding references associated with approved projects.",
  },
  {
    title: "Service Payments",
    description: "Documented payments for agreed services and obligations.",
  },
  {
    title: "Revenue Distributions",
    description: "Authorised distributions under documented commercial arrangements.",
  },
  {
    title: "Refunds and Adjustments",
    description: "Reviewed financial corrections and authorised refunds.",
  },
  {
    title: "Other Financial Activities",
    description: "Additional documented activities requiring financial review.",
  },
];

const proposedStatuses = [
  {
    title: "Recorded",
    description: "A financial record has been entered for administrative review.",
  },
  {
    title: "Under Verification",
    description: "Supporting evidence is being checked.",
  },
  {
    title: "Pending Approval",
    description: "The record requires an authorised financial decision.",
  },
  {
    title: "Approved",
    description: "The relevant financial record has received approval.",
  },
  {
    title: "Reconciled",
    description: "The record has been matched against verified supporting information.",
  },
  {
    title: "Disputed",
    description: "A financial discrepancy or disagreement requires investigation.",
  },
  {
    title: "Cancelled",
    description: "The record has been cancelled through an authorised process.",
  },
  {
    title: "Archived",
    description: "The record is retained under applicable financial recordkeeping policies.",
  },
];

const proposedFinancialFields = [
  "Unique financial record reference",
  "Associated partner reference",
  "Associated agreement reference",
  "Associated project reference",
  "Transaction category",
  "Transaction description",
  "Transaction amount",
  "Currency",
  "Transaction date",
  "Payment or transaction reference",
  "Supporting evidence reference",
  "Financial obligation reference",
  "Verification status",
  "Approval reference",
  "Reconciliation status",
  "Authorised reviewing officer",
  "Financial notes",
  "Record creation and modification history",
];

const financialControls = [
  {
    title: "Transaction Verification",
    description: "Organise verification of transaction references and supporting evidence.",
    icon: CheckCircle2,
  },
  {
    title: "Financial Approval",
    description: "Structure approval requirements for authorised financial decisions.",
    icon: ClipboardList,
  },
  {
    title: "Partner Reconciliation",
    description: "Associate financial records with the correct partner and agreement.",
    icon: Calculator,
  },
  {
    title: "Financial Documentation",
    description: "Organise receipts, statements and approved supporting records.",
    icon: FileCheck,
  },
  {
    title: "Audit History",
    description: "Maintain a traceable history of financial record administration.",
    icon: History,
  },
  {
    title: "Financial Protection",
    description: "Restrict confidential financial information to authorised personnel.",
    icon: LockKeyhole,
  },
];

const financialStandards = [
  "Record only verified financial information.",
  "Associate transactions with the correct partner and agreement.",
  "Require supporting evidence for financial records.",
  "Separate record entry from approval where appropriate.",
  "Restrict financial access according to authorised responsibilities.",
  "Maintain traceable financial review and approval history.",
  "Use verified transaction references for reconciliation.",
  "Protect banking and payment information.",
  "Investigate discrepancies before recording final outcomes.",
  "Retain financial records according to applicable legal and business policies.",
];

export default function PartnershipFinancialRecordsPage() {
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
            PARTNERSHIP MANAGEMENT / FINANCIAL RECORDS
          </div>

          <h1>Partnership Financial Records</h1>

          <p>
            A central financial administration workspace
            designed to organise partner contributions,
            approved financial obligations, transaction
            references, payment documentation, revenue
            arrangements, reconciliation and financial
            oversight across VANTAGE X GROUP LTD —
            Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Financial administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Financial accountability and protection</strong>

            <p>
              Financial records can represent important
              commercial obligations. Every operational
              financial record must be supported by
              verified evidence, appropriate approval
              and traceable reconciliation. This workspace
              does not process payments, access bank
              accounts or represent verified financial
              balances.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FINANCIAL ADMINISTRATION
              </span>

              <h2>Financial management areas</h2>

              <p>
                Proposed departments for administering
                partnership financial information.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {financialAreas.map((area) => {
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
                TRANSACTION CLASSIFICATION
              </span>

              <h2>Financial transaction categories</h2>

              <p>
                A proposed framework for classifying
                partnership financial activities.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {transactionCategories.map((category, index) => (
              <div
                className="information-row"
                key={category.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Banknote size={17} />

                <div>
                  <strong>{category.title}</strong>
                  <p>{category.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FINANCIAL RECORD STATUS
              </span>

              <h2>Proposed financial record lifecycle</h2>

              <p>
                Status definitions for organising financial
                verification, approval and reconciliation.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status.title}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Receipt size={17} />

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
                FINANCIAL RECORD STRUCTURE
              </span>

              <h2>Proposed financial information fields</h2>

              <p>
                Information fields to consider when
                implementing the verified financial
                administration system.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedFinancialFields.map((field, index) => (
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
                FINANCIAL CONTROLS
              </span>

              <h2>Financial administration capabilities</h2>

              <p>
                Planned capabilities for responsible
                partnership financial recordkeeping.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {financialControls.map((control) => {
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
                FINANCIAL GOVERNANCE
              </span>

              <h2>Financial protection standards</h2>

              <p>
                Principles for accurate, secure and
                accountable financial administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {financialStandards.map((standard) => (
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

          <h2>No live financial service connected</h2>

          <p>
            This workspace does not currently retrieve
            financial transactions, process payments,
            access banking services, calculate verified
            balances or modify financial records.
            Verified data sources, secure integrations,
            financial approval controls and audit logging
            are required before operational use.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>
              Awaiting verified financial integration.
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
