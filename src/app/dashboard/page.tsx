"use client";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  FileText,
  Globe2,
  Handshake,
  LayoutDashboard,
  ShieldCheck,
  Users,
  UserRoundCheck,
  Video,
  Wallet,
  Workflow,
  Zap,
} from "lucide-react";

const departments = [
  {
    name: "Website Management",
    description: "Manage website content, projects, services and enquiries.",
    icon: Globe2,
    status: "Integration pending",
  },
  {
    name: "Investor Portal",
    description: "Oversee investor accounts, applications and opportunities.",
    icon: Wallet,
    status: "Integration pending",
  },
  {
    name: "Client Portal",
    description: "Manage client relationships, requests and support.",
    icon: Users,
    status: "Integration pending",
  },
  {
    name: "Partnership Portal",
    description: "Review partnership applications, proposals and agreements.",
    icon: Handshake,
    status: "Integration pending",
  },
  {
    name: "VANTAGE X Community",
    description: "Monitor members, publications, engagement and moderation.",
    icon: Video,
    status: "Integration pending",
  },
  {
    name: "Financial Management",
    description: "Monitor transactions, invoices and financial reports.",
    icon: CircleDollarSign,
    status: "Integration pending",
  },
  {
    name: "User Administration",
    description: "Manage authorized accounts and administrator permissions.",
    icon: UserRoundCheck,
    status: "Integration pending",
  },
  {
    name: "Security & Protection",
    description: "Review access controls, security events and audit records.",
    icon: ShieldCheck,
    status: "Integration pending",
  },
  {
    name: "Documents & Records",
    description: "Organize corporate records, contracts and portal documents.",
    icon: FileText,
    status: "Integration pending",
  },
  {
    name: "Analytics & Intelligence",
    description: "Access verified business performance and reports.",
    icon: BarChart3,
    status: "Integration pending",
  },
  {
    name: "Notifications & Communication",
    description: "Coordinate alerts, announcements and messages.",
    icon: Bell,
    status: "Integration pending",
  },
  {
    name: "AI Intelligence",
    description: "Develop AI-assisted analysis, reporting and executive support.",
    icon: Zap,
    status: "Integration pending",
  },
  {
    name: "Automation & Workflow",
    description: "Coordinate approved workflows, reminders and tasks.",
    icon: Workflow,
    status: "Integration pending",
  },
  {
    name: "Global Activity Monitoring",
    description: "Monitor activity across connected platforms.",
    icon: Activity,
    status: "Integration pending",
  },
  {
    name: "Business Intelligence",
    description: "Bring together verified operational information.",
    icon: BarChart3,
    status: "Integration pending",
  },
  {
    name: "System Configuration",
    description: "Control approved platform settings and configuration.",
    icon: Building2,
    status: "Integration pending",
  },
];

const overviewItems = [
  { label: "Registered Users", description: "Awaiting verified connection", icon: Users },
  { label: "Pending Applications", description: "Awaiting verified connection", icon: FileText },
  { label: "Website Visitors", description: "Visitor analytics not connected", icon: Globe2 },
  { label: "Recorded Transactions", description: "Awaiting verified connection", icon: CircleDollarSign },
];
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const router = useRouter();
  return (
    <main className="dashboard">
      <button
  type="button"
  onClick={() => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/dashboard");
    }
  }}
  className="dashboard-back-button"
>
  ← Back to Previous Section
</button>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">VX</div>
          <div>
            <strong>VANTAGE X</strong>
            <span>SUPER ADMINISTRATION</span>
          </div>
        </div>

        <div className="sidebar-label">COMMAND CENTRE</div>

        <div className="nav-item active">
          <LayoutDashboard size={18} />
          <span>Executive Dashboard</span>
        </div>

        <div className="sidebar-bottom">
          <div className="security-note">
            <ShieldCheck size={19} />
            <div>
              <strong>Protected Environment</strong>
              <span>Administrator access verified at entry</span>
            </div>
          </div>

          <div className="sidebar-footer">
            VANTAGE X GROUP LTD
            <span>Building Value. Creating Opportunities.</span>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div>
            <span className="eyebrow">VANTAGE X GROUP LTD</span>
            <h1>Executive Dashboard</h1>
          </div>

          <div className="topbar-right">
            <span className="admin-status">
              <span className="status-dot" />
              Secure administrator session
            </span>
            <div className="admin-avatar">CEO</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome-panel">
            <div className="welcome-copy">
              <span className="welcome-tag">CENTRAL OPERATIONS</span>

              <h2>
                One command centre.
                <br />
                The entire VANTAGE X ecosystem.
              </h2>

              <p>
                Coordinate corporate operations, oversee connected platforms,
                monitor business performance and make informed executive
                decisions from one protected administration environment.
              </p>

              <div className="welcome-meta">
                <span>
                  <ShieldCheck size={15} />
                  Access-controlled environment
                </span>
                <span>
                  <Activity size={15} />
                  Integration-ready architecture
                </span>
              </div>
            </div>

            <div className="welcome-emblem">
              <div className="emblem-ring">
                <span>VX</span>
                <small>GROUP LTD</small>
              </div>
            </div>
          </section>

          <section className="section-heading">
            <div>
              <span className="eyebrow">BUSINESS OVERVIEW</span>
              <h2>Executive performance indicators</h2>
              <p>
                Verified figures will appear as approved data connections
                become available.
              </p>
            </div>

            <span className="live-label">
              <span className="status-dot" />
              Data connection pending
            </span>
          </section>

          <section className="overview-grid">
            {overviewItems.map((item) => {
              const Icon = item.icon;

              return (
                <article className="overview-card" key={item.label}>
                  <div className="overview-top">
                    <span>{item.label}</span>
                    <div className="overview-icon">
                      <Icon size={19} />
                    </div>
                  </div>

                  <div className="overview-value">—</div>

                  <div className="overview-description">
                    <Clock3 size={13} />
                    {item.description}
                  </div>
                </article>
              );
            })}
          </section>
          
          <section className="section-heading department-heading">
            <div>
              <span className="eyebrow">ENTERPRISE ADMINISTRATION</span>
              <h2>Department command directory</h2>
              <p>
                The sixteen administrative divisions planned for unified
                VANTAGE X operations.
              </p>
            </div>

            <span className="department-count">16 DIVISIONS</span>
          </section>

          
<section className="department-grid">
  {departments.map((department, index) => {
    const Icon = department.icon;

    const card = (
      <article className="department-card">
        <div className="department-card-top">
          <div className="department-icon">
            <Icon size={21} />
          </div>

          <span className="department-number">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3>{department.name}</h3>
        <p>{department.description}</p>

        <div className="department-status">
          <span className="pending-dot" />
          {department.status}
        </div>

        <div className="department-card-footer">
          <span>
            {departmentRoutes[department.name]
  ? "Open department workspace"
  : "Department workspace"}
          </span>
          <ArrowUpRight size={16} />
        </div>
      </article>
    );


  const departmentRoutes: Record<string, string> = {
  "Website Management": "/dashboard/website",
  "Investor Portal": "/dashboard/investors",
  "Client Portal": "/dashboard/clients",
  "Partnership Portal": "/dashboard/partnerships",
  "VANTAGE X Community": "/dashboard/community",
  "Financial Management": "/dashboard/finance",
  "User Administration": "/dashboard/users",
  "Security & Protection": "/dashboard/security",
  "Documents & Records": "/dashboard/documents",
  "Analytics & Intelligence": "/dashboard/analytics",
    "Notifications & Communication": "/dashboard/communications",
    "AI Intelligence": "/dashboard/intelligence",
"Automation & Workflow": "/dashboard/automation",
"Global Activity Monitoring": "/dashboard/activity",
"Business Intelligence": "/dashboard/business-intelligence",
"System Configuration": "/dashboard/configuration",
};

const route = departmentRoutes[department.name];

if (route) {
  return (
    <Link
      href={route}
      className="department-link"
      key={department.name}
    >
      {card}
    </Link>
  );
}

return card;

  
  })}
</section>
          
            {departments.map((department, index) => {
              const Icon = department.icon;

              return (
                <article className="department-card" key={department.name}>
                  <div className="department-card-top">
                    <div className="department-icon">
                      <Icon size={21} />
                    </div>

                    <span className="department-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{department.name}</h3>
                  <p>{department.description}</p>

                  <div className="department-status">
                    <span className="pending-dot" />
                    {department.status}
                  </div>

                  <div className="department-card-footer">
                    <span>Department workspace</span>
                    <ArrowUpRight size={16} />
                  </div>
                </article>
              );
            })}
          </section>

          <section className="bottom-grid">
            <article className="information-panel">
              <div className="panel-icon">
                <CheckCircle2 size={20} />
              </div>

              <div>
                <h3>Platform protection principles</h3>
                <p>
                  Existing VANTAGE X databases and portals remain separate
                  from this application until an authorized, verified
                  integration is established. No existing records are
                  modified by this dashboard.
                </p>
              </div>
            </article>

            <article className="information-panel">
              <div className="panel-icon">
                <Zap size={20} />
              </div>

              <div>
                <h3>VANTAGE INTELLIGENCE</h3>
                <p>
                  The AI executive assistant will be introduced after
                  secure data access, permissions, audit controls and
                  human approval workflows are established.
                </p>
              </div>
            </article>
          </section>

          <footer className="dashboard-footer">
            <span>© {new Date().getFullYear()} VANTAGE X GROUP LTD</span>
            <span>Building Value. Creating Opportunities.</span>
            <span>SUPER ADMINISTRATION CENTRE</span>
          </footer>
        </div>
      </section>
      
      <style jsx>{`
        .dashboard {
          min-height: 100vh;
          display: flex;
          background: #f7f5ef;
          color: #172536;
          font-family: Arial, sans-serif;
        }

        .sidebar {
          width: 255px;
          min-width: 255px;
          min-height: 100vh;
          background: #091725;
          color: #fff;
          padding: 28px 20px;
          display: flex;
          flex-direction: column;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 5px 3px 32px;
          border-bottom: 1px solid #263747;
        }

        .brand-mark {
          width: 43px;
          height: 43px;
          border: 1px solid #c5a36a;
          color: #c5a36a;
          display: grid;
          place-items: center;
          font-family: Georgia, serif;
          font-size: 20px;
          font-weight: bold;
        }

        .brand strong,
        .brand span {
          display: block;
        }

        .brand strong {
          font-size: 15px;
          letter-spacing: 1.5px;
        }

        .brand span {
          color: #c5a36a;
          font-size: 8px;
          letter-spacing: 1.2px;
          margin-top: 5px;
        }

        .sidebar-label,
        .eyebrow {
          font-size: 10px;
          letter-spacing: 1.8px;
          font-weight: 700;
          color: #a18a62;
        }

        .sidebar-label {
          margin: 34px 9px 15px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 12px;
          border-radius: 7px;
          color: #c5ced6;
          font-size: 13px;
        }

        .nav-item.active {
          background: #172d40;
          color: #e4c58e;
          border-left: 3px solid #c5a36a;
        }

        .sidebar-bottom {
          margin-top: auto;
        }

        .security-note {
          display: flex;
          gap: 10px;
          padding: 14px 10px;
          background: #11283a;
          border: 1px solid #263c4d;
          border-radius: 8px;
          color: #c5a36a;
        }

        .security-note strong,
        .security-note span {
          display: block;
        }

        .security-note strong {
          color: #f1eee7;
          font-size: 11px;
        }

        .security-note span {
          color: #aab7c1;
          font-size: 9px;
          line-height: 1.5;
          margin-top: 5px;
        }

        .sidebar-footer {
          color: #d5c39f;
          font-size: 9px;
          letter-spacing: 1px;
          margin: 24px 5px 0;
        }

        .sidebar-footer span {
          display: block;
          color: #81909c;
          letter-spacing: 0;
          margin-top: 7px;
        }

        .main-area {
          min-width: 0;
          flex: 1;
        }

        .topbar {
          min-height: 84px;
          padding: 18px 4.2%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #fff;
          border-bottom: 1px solid #e9e5dc;
        }

        .topbar h1 {
          font-family: Georgia, serif;
          font-size: 23px;
          font-weight: 500;
          margin: 5px 0 0;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .admin-status {
          font-size: 10px;
          color: #64717c;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #b58c48;
          display: inline-block;
        }

        .admin-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #091725;
          color: #e3c48c;
          display: grid;
          place-items: center;
          font-size: 10px;
          font-weight: bold;
        }

        .content {
          max-width: 1500px;
          margin: auto;
          padding: 30px 4.2% 24px;
        }

        .welcome-panel {
          min-height: 255px;
          background: #0c2031;
          border-radius: 12px;
          padding: 38px 42px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          overflow: hidden;
          color: #fff;
          position: relative;
        }

        .welcome-copy {
          max-width: 690px;
          position: relative;
          z-index: 1;
        }

        .welcome-tag {
          color: #d1b47d;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: bold;
        }

        .welcome-panel h2 {
          font-family: Georgia, serif;
          font-size: clamp(25px, 3vw, 37px);
          line-height: 1.2;
          font-weight: 400;
          margin: 14px 0;
        }

        .welcome-panel p {
          color: #c0cbd3;
          font-size: 12px;
          line-height: 1.9;
          max-width: 650px;
        }

        .welcome-meta {
          display: flex;
          gap: 22px;
          flex-wrap: wrap;
          margin-top: 23px;
          color: #d6c29c;
          font-size: 10px;
        }

        .welcome-meta span {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .welcome-emblem {
          width: 205px;
          height: 205px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border: 1px solid #34485a;
          border-radius: 50%;
          margin-right: 30px;
        }

        .emblem-ring {
          width: 145px;
          height: 145px;
          border: 1px solid #c5a36a;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #c5a36a;
        }

        .emblem-ring span {
          font-family: Georgia, serif;
          font-size: 49px;
        }

        .emblem-ring small {
          font-size: 8px;
          letter-spacing: 2px;
        }

        .section-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 15px;
          margin: 34px 0 17px;
        }

        .section-heading h2 {
          font-family: Georgia, serif;
          font-size: 21px;
          font-weight: 500;
          margin: 6px 0;
        }

        .section-heading p {
          font-size: 11px;
          color: #7c858b;
          margin: 0;
          line-height: 1.6;
        }

        .live-label,
        .department-count {
          font-size: 9px;
          color: #7b7466;
          border: 1px solid #e2dccf;
          border-radius: 30px;
          padding: 8px 11px;
          white-space: nowrap;
        }

        .live-label {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .overview-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .overview-card {
          background: #fff;
          border: 1px solid #ebe7de;
          border-radius: 9px;
          padding: 17px;
          min-width: 0;
        }

        .overview-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #69737b;
          font-size: 11px;
          gap: 8px;
        }

        .overview-icon {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 8px;
          background: #f5f0e6;
          color: #a78349;
        }

        .overview-value {
          font-family: Georgia, serif;
          font-size: 31px;
          color: #16283a;
          margin: 12px 0 5px;
        }

        .overview-description {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #92999d;
          font-size: 9px;
        }

        .department-heading {
          margin-top: 39px;
        }

        .department-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 13px;
        }

        .department-card {
          background: #fff;
          border: 1px solid #ebe7de;
          border-radius: 9px;
          padding: 17px;
          min-width: 0;
          transition: transform .2s, border-color .2s;
        }

        .department-card:hover {
          transform: translateY(-3px);
          border-color: #c5a36a;
        }

        .department-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .department-icon {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: #f4efe5;
          color: #a78349;
          display: grid;
          place-items: center;
        }

        .department-number {
          font-family: Georgia, serif;
          color: #c6b99f;
          font-size: 15px;
        }

        .department-card h3 {
          font-size: 13px;
          margin: 16px 0 7px;
          color: #172b3c;
        }

        .department-card p {
          font-size: 10px;
          line-height: 1.7;
          color: #7e888e;
          min-height: 51px;
          margin: 0;
        }

        .department-status {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #8a795a;
          font-size: 9px;
          margin-top: 15px;
        }

        .pending-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #c5a36a;
        }

        .department-card-footer {
          border-top: 1px solid #f0ede6;
          margin-top: 14px;
          padding-top: 11px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #9b8a6c;
          font-size: 9px;
        }

        .bottom-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-top: 27px;
        }

        .information-panel {
          display: flex;
          gap: 13px;
          background: #fff;
          border: 1px solid #ebe7de;
          padding: 19px;
          border-radius: 9px;
        }

        .panel-icon {
          color: #a78349;
        }

        .information-panel h3 {
          font-size: 12px;
          margin: 0 0 7px;
        }

        .information-panel p {
          color: #7b858c;
          font-size: 10px;
          line-height: 1.8;
          margin: 0;
        }

        .dashboard-footer {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          color: #96958e;
          font-size: 9px;
          border-top: 1px solid #e6e1d7;
          margin-top: 28px;
          padding-top: 18px;
          letter-spacing: .5px;
        }

        @media (max-width: 1100px) {
          .department-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .overview-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .welcome-emblem {
            margin-right: 0;
          }
        }

        @media (max-width: 760px) {
          .sidebar {
            display: none;
          }

          .topbar {
            padding: 16px 5%;
          }

          .topbar h1 {
            font-size: 20px;
          }

          .admin-status {
            display: none;
          }

          .content {
            padding: 19px 4% 20px;
          }

          .welcome-panel {
            padding: 27px 23px;
            min-height: 0;
          }

          .welcome-emblem {
            display: none;
          }

          .welcome-panel h2 {
            font-size: 27px;
          }

          .welcome-meta {
            gap: 11px;
            flex-direction: column;
          }

          .section-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .department-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 9px;
          }

          .department-card {
            padding: 13px;
          }

          .department-card h3 {
            font-size: 12px;
          }

          .department-card p {
            min-height: 70px;
          }

          .bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 390px) {
          .overview-grid {
            grid-template-columns: 1fr 1fr;
            gap: 8px;
          }

          .overview-card {
            padding: 12px;
          }

          .overview-top {
            font-size: 10px;
          }

          .department-grid {
            grid-template-columns: 1fr;
          }

          .department-card p {
            min-height: 0;
          }

          .dashboard-footer {
            flex-direction: column;
          }
        }

        .department-link {
  display: block;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}

.department-link:focus-visible {
  outline: 2px solid #c5a36a;
  outline-offset: 4px;
  border-radius: 9px;
}
.dashboard-back-button {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin: 18px 5%;
  padding: 11px 18px;
  border: 1px solid #c5a36a;
  border-radius: 7px;
  background: #091725;
  color: #f7f5ef;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dashboard-back-button:hover {
  background: #c5a36a;
  color: #091725;
}

.dashboard-back-button:focus-visible {
  outline: 3px solid #c5a36a;
  outline-offset: 3px;
}
      `}</style>
    </main>
  );
}
