
import Link from "next/link";
import {
  ArrowLeft,
  Wallet,
  Receipt,
  CreditCard,
  Banknote,
  FileText,
  ShieldCheck,
  ChartNoAxesCombined,
  ClipboardList,
  History,
  Clock3,
  CheckCircle2,
  AlertCircle,
  CircleDollarSign,
  Building2,
  Users,
  LockKeyhole,
  Database,
  FileCheck,
  CalendarDays,
  Landmark,
  BriefcaseBusiness,
} from "lucide-react";

const financialAreas = [
  {
    title: "Client Payment Records",
    description:
      "Organise authorised records of payments associated with client accounts and services.",
    icon: Wallet,
  },
  {
    title: "Invoice Management",
    description:
      "Structure invoice references, issue dates, due dates and payment status records.",
    icon: Receipt,
  },
  {
    title: "Receipt Management",
    description:
      "Organise payment receipt references and supporting documentation.",
    icon: FileCheck,
  },
  {
    title: "Transaction Records",
    description:
      "Provide a structured framework for reviewing authorised transaction information.",
    icon: CreditCard,
  },
  {
    title: "Financial Statements",
    description:
      "Organise approved financial statements and client account summaries.",
    icon: FileText,
  },
  {
    title: "Outstanding Balances",
    description:
      "Structure the review of outstanding invoices and recorded obligations.",
    icon: CircleDollarSign,
  },
  {
    title: "Financial History",
    description:
      "Maintain a traceable structure for historical financial records.",
    icon: History,
  },
  {
    title: "Financial Oversight",
    description:
      "Support authorised management review of client-related financial records.",
    icon: ChartNoAxesCombined,
  },
];

const financialCategories = [
  "Client invoices",
  "Payment confirmations",
  "Official receipts",
  "Service charges",
  "Project-related payments",
  "Property-related payments",
  "Approved refunds and adjustments",
  "Financial statements",
  "Outstanding obligations",
  "Other authorised financial records",
];

const paymentStatuses = [
  "Pending",
  "Awaiting confirmation",
  "Partially paid",
  "Paid",
  "Overdue",
  "Under review",
  "Refund requested",
  "Refund processed",
  "Cancelled",
];

const proposedRecordFields = [
  "Unique financial record reference",
  "Client account reference",
  "Related project or service reference",
  "Invoice or receipt reference",
  "Transaction date",
  "Recorded amount and currency",
  "Payment method reference",
  "Payment status",
  "Authorised reviewer",
  "Supporting document reference",
  "Record creation and update history",
];

const financialControls = [
  "Never treat an unverified payment as confirmed.",
  "Restrict financial records to appropriately authorised personnel.",
  "Maintain accurate references for invoices, receipts and transactions.",
  "Protect confidential client financial information.",
  "Require appropriate approval for refunds and financial adjustments.",
  "Preserve an auditable history of financial record changes.",
  "Separate administrative records from actual bank balances.",
  "Use verified financial integrations before reporting live totals.",
];

const futureCapabilities = [
  {
    title: "Invoice Administration",
    description:
      "Introduce controlled invoice recording and administrative review.",
    icon: Receipt,
  },
  {
    title: "Payment Reconciliation",
    description:
      "Compare authorised payment records with verified transaction information.",
    icon: Landmark,
  },
  {
    title: "Receipt Administration",
    description:
      "Organise approved receipts and supporting payment documentation.",
    icon: FileCheck,
  },
  {
    title: "Financial Reporting",
    description:
      "Prepare reports from verified financial records and approved data sources.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Refund Review",
    description:
      "Introduce controlled review and approval procedures for refunds.",
    icon: Banknote,
  },
  {
    title: "Financial Audit Trail",
    description:
      "Record authorised administrative changes and financial review activities.",
    icon: ClipboardList,
  },
];

export default function ClientFinancialRecordsPage() {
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
            CLIENT MANAGEMENT / FINANCIAL ADMINISTRATION
          </div>

          <h1>Client Financial Records</h1>

          <p>
            A central administrative workspace designed
            to organise client invoices, payment records,
            receipts, transaction references, financial
            statements, outstanding obligations and
            authorised financial reviews across VANTAGE X
            GROUP LTD — Estates &amp; Co.
          </p>

          <div className="workspace-status">
            <span />
            Financial administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Financial accuracy and accountability</strong>

            <p>
              Financial information must be accurate,
              traceable and appropriately authorised.
              This workspace currently provides a proposed
              management structure only. It does not
              process payments, access bank accounts,
              issue invoices, confirm transactions or
              modify existing financial records.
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
                Planned capabilities for administering
                client-related financial records.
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
                FINANCIAL CLASSIFICATION
              </span>

              <h2>Proposed financial record categories</h2>

              <p>
                Suggested classifications for future
                financial record organisation.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {financialCategories.map((category, index) => (
              <div
                className="information-row"
                key={category}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FileText size={17} />

                <span>{category}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PAYMENT TRACKING
              </span>

              <h2>Proposed payment statuses</h2>

              <p>
                Suggested status classifications for
                future financial record administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {paymentStatuses.map((status, index) => (
              <div
                className="information-row"
                key={status}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <CircleDollarSign size={17} />

                <span>{status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FINANCIAL DATA STRUCTURE
              </span>

              <h2>Proposed financial record information</h2>

              <p>
                Illustrative information fields for
                future financial record management.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedRecordFields.map((field, index) => (
              <div
                className="information-row"
                key={field}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <ClipboardList size={17} />

                <span>{field}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                FUTURE FINANCIAL TOOLS
              </span>

              <h2>Planned financial capabilities</h2>

              <p>
                Features to be considered after the
                required financial data sources,
                permissions and approval controls
                have been verified.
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
                FINANCIAL GOVERNANCE
              </span>

              <h2>Financial security and control standards</h2>

              <p>
                Principles for accurate, responsible
                and auditable financial administration.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {financialControls.map((control) => (
              <div
                className="information-row"
                key={control}
              >
                <ShieldCheck size={17} />
                <span>{control}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Database size={34} />

          <h2>No live financial data connected</h2>

          <p>
            This workspace is not connected to a payment
            gateway, banking service, accounting platform
            or verified financial database. No live
            balances, transactions or payment statuses
            are available here. Existing financial
            systems and records remain untouched.
            Future integrations will require verified
            data sources, strict permissions and
            appropriate financial approval controls.
          </p>

          <div className="workspace-empty-footer">
            <Clock3 size={16} />
            <span>Awaiting verified financial integration.</span>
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
