
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Banknote,
  BarChart3,
  CheckCircle2,
  CircleDollarSign,
  CreditCard,
  FileText,
  Receipt,
  RefreshCcw,
  Scale,
  ShieldCheck,
  Wallet,
} from "lucide-react";

const financeAreas = [
  {
    title: "Financial Overview",
    description:
      "Prepare a consolidated view of verified financial activity across the VANTAGE X ecosystem.",
    icon: BarChart3,
  },
  {
    title: "Transaction Records",
    description:
      "Review recorded financial transactions, references, dates and transaction statuses.",
    icon: Receipt,
  },
  {
    title: "Payment Management",
    description:
      "Monitor payment records, payment confirmations and outstanding payment obligations.",
    icon: CreditCard,
  },
  {
    title: "Invoices & Receipts",
    description:
      "Organise invoice records, payment receipts and related financial documentation.",
    icon: FileText,
  },
  {
    title: "Revenue Management",
    description:
      "Prepare revenue summaries and monitor verified income across business activities.",
    icon: CircleDollarSign,
  },
  {
    title: "Expenses Management",
    description:
      "Organise recorded operational expenses and authorised business expenditure.",
    icon: Wallet,
  },
  {
    title: "Refunds & Disputes",
    description:
      "Review refund requests, payment disputes and their documented resolution stages.",
    icon: RefreshCcw,
  },
  {
    title: "Financial Statements",
    description:
      "Prepare financial summaries, statements and management reporting records.",
    icon: Scale,
  },
  {
    title: "Financial Reconciliation",
    description:
      "Support the review and reconciliation of recorded transactions against verified records.",
    icon: Banknote,
  },
];

const financialControls = [
  "Financial figures must come from verified transaction records.",
  "Payment confirmations must be supported by authorised evidence.",
  "Refunds and financial adjustments must require appropriate approval.",
  "Financial records must retain traceable histories.",
  "Sensitive financial information must be protected through access controls.",
];

export default function FinancialManagementPage() {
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
          FINANCIAL MANAGEMENT & CONTROL
        </div>

        <h1>Financial Intelligence & Administration</h1>

        <p>
          A central financial administration environment designed to organise
          transaction records, payments, invoices, receipts, revenue, expenses,
          refunds, reconciliation and financial reporting across VANTAGE X
          GROUP LTD.
        </p>

        <div className="workspace-hero-tags">
          <span>
            <CircleDollarSign size={15} />
            Financial oversight
          </span>
          <span>
            <ShieldCheck size={15} />
            Financial protection
          </span>
          <span>
            <CheckCircle2 size={15} />
            Accountable records
          </span>
        </div>
      </section>

      <section className="workspace-section">
        <div className="workspace-section-heading">
          <div>
            <span className="workspace-eyebrow">
              FINANCIAL ADMINISTRATION DEPARTMENTS
            </span>
            <h2>Finance & Treasury Centre</h2>
            <p>
              Explore the financial functions planned for centralised
              administration and oversight.
            </p>
          </div>
        </div>

        <div className="workspace-grid">
          {financeAreas.map((area) => {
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
            FINANCIAL GOVERNANCE & SECURITY
          </span>

          <h2>Accuracy, Transparency & Financial Accountability</h2>

          <p>
            Financial Management is designed to support responsible financial
            administration. This initial workspace does not process payments,
            access bank accounts or change existing financial records. Future
            integrations will use verified data sources, controlled permissions
            and appropriate approval procedures.
          </p>

          <ul>
            {financialControls.map((control) => (
              <li key={control}>
                <CheckCircle2 size={16} />
                {control}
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
