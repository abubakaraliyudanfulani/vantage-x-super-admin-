"use client";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
  FileCheck,
  ClipboardList,
  HandCoins,
  FileText,
  MessageSquare,
  ChartNoAxesCombined,
  ShieldCheck,
  Clock3,
  Wallet,
} from "lucide-react";

const investorAreas = [
  {
    icon: Users,
    title: "Investor Directory",
    description: "Review investor profiles, account information and investor records.",
  },
  {
    icon: ClipboardList,
    title: "Investor Applications",
    description: "Review submitted applications and manage their approval workflow.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Investment Opportunities",
    description: "Organise investment opportunities, proposals and project information.",
  },
  {
    icon: FileCheck,
    title: "Verification & Compliance",
    description: "Coordinate identity verification and required compliance records.",
  },
  {
    icon: HandCoins,
    title: "Investment Records",
    description: "Maintain authorised investment records and participation information.",
  },
  {
    icon: Wallet,
    title: "Payment Records",
    description: "Review recorded payments and payment-related documentation.",
  },
  {
    icon: FileText,
    title: "Investor Documents",
    description: "Organise agreements, submitted documents and official records.",
  },
  {
    icon: MessageSquare,
    title: "Investor Communication",
    description: "Coordinate investor enquiries, updates and official communications.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Investor Reports",
    description: "Prepare verified investor activity and engagement reports.",
  },
];

export default function InvestorManagementPage() {
  return (
    <main className="investor-page">
      <header className="page-header">
        <Link href="/dashboard" className="back-link">
          <ArrowLeft size={17} />
          Executive Dashboard
        </Link>

        <span className="eyebrow">INVESTOR RELATIONS & ADMINISTRATION</span>

        <div className="hero">
          <div>
            <span className="hero-label">VANTAGE X GROUP LTD</span>
            <h1>Investor Portal Management</h1>
            <p>
              A central administrative workspace for investor relationships,
              applications, investment opportunities, records and
              investor services.
            </p>
          </div>

          <div className="hero-symbol">
            <BriefcaseBusiness size={45} />
          </div>
        </div>
      </header>

      <section className="protection">
        <ShieldCheck size={23} />
        <div>
          <h3>Investor Data Protection</h3>
          <p>
            This workspace is an administrative interface. Existing
            Investor Portal accounts, applications and records remain
            untouched. Live data access will only be introduced after
            permissions and database access have been verified.
          </p>
        </div>
      </section>

      <section className="summary-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">INVESTOR OVERVIEW</span>
            <h2>Administrative indicators</h2>
            <p>Verified figures will appear after secure integration.</p>
          </div>
        </div>

        <div className="summary-grid">
          {[
            { label: "Registered Investors", icon: Users },
            { label: "Pending Applications", icon: ClipboardList },
            { label: "Investment Opportunities", icon: BriefcaseBusiness },
            { label: "Recorded Investments", icon: HandCoins },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <article className="summary-card" key={item.label}>
                <div className="summary-top">
                  <span>{item.label}</span>
                  <Icon size={20} />
                </div>
                <strong>—</strong>
                <small>
                  <Clock3 size={12} />
                  Awaiting verified connection
                </small>
              </article>
            );
          })}
        </div>
      </section>

      <section className="management-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">INVESTOR OPERATIONS</span>
            <h2>Management workspaces</h2>
            <p>
              Administrative functions planned for the Investor Portal.
            </p>
          </div>
          <span className="count">09 MANAGEMENT AREAS</span>
        </div>

        <div className="area-grid">
          {investorAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <article className="area-card" key={area.title}>
                <div className="area-top">
                  <div className="area-icon">
                    <Icon size={22} />
                  </div>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <h3>{area.title}</h3>
                <p>{area.description}</p>

                <div className="area-status">
                  <span />
                  Integration pending
                </div>

                <div className="area-footer">
                  <span>Management workspace</span>
                  <ArrowUpRight size={16} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="approval-panel">
        <div className="approval-icon">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h3>Human-controlled approval procedures</h3>
          <p>
            Investor approvals, rejections, financial decisions,
            document verification and other sensitive actions must
            remain subject to authorised administrator review.
            AI assistance will not independently approve investments
            or alter investor records.
          </p>
        </div>
      </section>

      <footer className="page-footer">
        <span>VANTAGE X GROUP LTD</span>
        <span>INVESTOR ADMINISTRATION</span>
        <span>BUILDING VALUE. CREATING OPPORTUNITIES.</span>
      </footer>

      <style jsx>{`
        .investor-page {
          min-height: 100vh;
          padding: 32px;
          background: #f7f5ef;
          color: #172536;
        }

        .page-header,
        .summary-section,
        .management-section,
        .page-footer {
          max-width: 1250px;
          margin-left: auto;
          margin-right: auto;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 32px;
          color: #927448;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
        }

        .eyebrow {
          color: #a3834e;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .hero {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
          margin-top: 17px;
          padding: 38px;
          border-radius: 16px;
          background: #091725;
          color: #fff;
        }

        .hero-label {
          color: #c5a36a;
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .hero h1 {
          margin: 13px 0;
          font-family: Georgia, serif;
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 500;
        }

        .hero p {
          max-width: 660px;
          color: #c0cbd3;
          font-size: 13px;
          line-height: 1.9;
        }

        .hero-symbol {
          display: grid;
          place-items: center;
          width: 95px;
          height: 95px;
          flex-shrink: 0;
          color: #c5a36a;
          border: 1px solid #66583e;
          border-radius: 50%;
        }

        .protection,
        .approval-panel {
          display: flex;
          gap: 15px;
          align-items: flex-start;
          max-width: 1250px;
          margin: 23px auto;
          padding: 21px;
          border: 1px solid #e7e0d3;
          border-radius: 12px;
          background: #fff;
          color: #a3834e;
        }

        .protection h3,
        .approval-panel h3 {
          margin: 1px 0 7px;
          color: #182536;
          font-size: 14px;
        }

        .protection p,
        .approval-panel p {
          margin: 0;
          color: #73808b;
          font-size: 12px;
          line-height: 1.9;
        }

        .summary-section,
        .management-section {
          margin-top: 39px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 15px;
          margin-bottom: 19px;
        }

        .section-heading h2 {
          margin: 8px 0 6px;
          font-family: Georgia, serif;
          font-size: 25px;
          font-weight: 500;
        }

        .section-heading p {
          margin: 0;
          color: #7a858e;
          font-size: 12px;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .summary-card {
          padding: 19px;
          border: 1px solid #eae5dc;
          border-radius: 11px;
          background: #fff;
        }

        .summary-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          color: #66727d;
          font-size: 11px;
        }

        .summary-top :global(svg) {
          color: #a3834e;
        }

        .summary-card strong {
          display: block;
          margin: 14px 0 8px;
          font-family: Georgia, serif;
          font-size: 31px;
          font-weight: 400;
        }

        .summary-card small {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #939a9e;
          font-size: 9px;
        }

        .count {
          color: #8a7047;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          white-space: nowrap;
        }

        .area-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 15px;
        }

        .area-card {
          display: flex;
          flex-direction: column;
          min-height: 220px;
          padding: 20px;
          border: 1px solid #eae5dc;
          border-radius: 12px;
          background: #fff;
          transition: transform .2s, box-shadow .2s;
        }

        .area-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px #0917250c;
        }

        .area-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .area-top > span {
          color: #c4b99f;
          font-family: Georgia, serif;
          font-size: 15px;
        }

        .area-icon {
          display: grid;
          place-items: center;
          width: 43px;
          height: 43px;
          color: #a3834e;
          background: #f5efe3;
          border-radius: 11px;
        }

        .area-card h3 {
          margin: 18px 0 8px;
          font-size: 14px;
        }

        .area-card p {
          flex: 1;
          margin: 0;
          color: #75808d;
          font-size: 11px;
          line-height: 1.8;
        }

        .area-status {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 16px;
          color: #8b795c;
          font-size: 10px;
          font-weight: 700;
        }

        .area-status span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #c5a36a;
        }

        .area-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 13px;
          padding-top: 12px;
          border-top: 1px solid #f0ede7;
          color: #9b8a6c;
          font-size: 10px;
        }

        .approval-panel {
          margin-top: 32px;
        }

        .page-footer {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 42px;
          padding-top: 19px;
          border-top: 1px solid #e4ded4;
          color: #8b929a;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        @media (max-width: 950px) {
          .area-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .investor-page {
            padding: 19px 14px;
          }

          .hero {
            padding: 27px 21px;
          }

          .hero-symbol {
            width: 65px;
            height: 65px;
          }

          .hero-symbol :global(svg) {
            width: 31px;
          }

          .area-grid {
            grid-template-columns: 1fr;
          }

          .section-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .page-footer {
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
          }
