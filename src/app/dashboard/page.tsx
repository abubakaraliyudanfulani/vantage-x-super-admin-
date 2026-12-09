
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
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
    description: "Manage corporate website content, projects, services and enquiries.",
    icon: Globe2,
    route: "/dashboard/website",
  },
  {
    name: "Investor Portal",
    description: "Oversee investor accounts, applications and opportunities.",
    icon: Wallet,
    route: "/dashboard/investors",
  },
  {
    name: "Client Portal",
    description: "Manage client relationships, requests and support.",
    icon: Users,
    route: "/dashboard/clients",
  },
  {
    name: "Partnership Portal",
    description: "Review partnership applications, proposals and agreements.",
    icon: Handshake,
    route: "/dashboard/partnerships",
  },
  {
    name: "VANTAGE X Community",
    description: "Monitor members, publications, engagement and moderation.",
    icon: Video,
    route: "/dashboard/community",
  },
  {
    name: "Financial Management",
    description: "Monitor approved financial records, invoices and reports.",
    icon: CircleDollarSign,
    route: "/dashboard/finance",
  },
  {
    name: "User Administration",
    description: "Manage authorized accounts and administrator permissions.",
    icon: UserRoundCheck,
    route: "/dashboard/users",
  },
  {
    name: "Security & Protection",
    description: "Review access controls, security events and audit records.",
    icon: ShieldCheck,
    route: "/dashboard/security",
  },
  {
    name: "Documents & Records",
    description: "Organize corporate records, contracts and documents.",
    icon: FileText,
    route: "/dashboard/documents",
  },
  {
    name: "Analytics & Intelligence",
    description: "Access verified business performance and reports.",
    icon: BarChart3,
    route: "/dashboard/analytics",
  },
  {
    name: "Notifications & Communication",
    description: "Coordinate alerts, announcements and messages.",
    icon: Bell,
    route: "/dashboard/communications",
  },
  {
    name: "AI Intelligence",
    description: "Develop AI-assisted analysis and executive support.",
    icon: Zap,
    route: "/dashboard/intelligence",
  },
  {
    name: "Automation & Workflow",
    description: "Coordinate approved workflows, reminders and tasks.",
    icon: Workflow,
    route: "/dashboard/automation",
  },
  {
    name: "Global Activity Monitoring",
    description: "Monitor activity across connected platforms.",
    icon: Activity,
    route: "/dashboard/activity",
  },
  {
    name: "Business Intelligence",
    description: "Bring together verified operational information.",
    icon: BarChart3,
    route: "/dashboard/business-intelligence",
  },
  {
    name: "System Configuration",
    description: "Control approved platform settings and configuration.",
    icon: Building2,
    route: "/dashboard/configuration",
  },
];

const overviewItems = [
  {
    label: "Registered Users",
    description: "Awaiting verified connection",
    icon: Users,
  },
  {
    label: "Pending Applications",
    description: "Awaiting verified connection",
    icon: FileText,
  },
  {
    label: "Website Visitors",
    description: "Visitor analytics not connected",
    icon: Globe2,
  },
  {
    label: "Recorded Transactions",
    description: "Awaiting verified connection",
    icon: CircleDollarSign,
  },
];

export default function DashboardPage() {
  const router = useRouter();

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">VX</div>
          <div>
            <strong>VANTAGE X</strong>
            <span>SUPER ADMINISTRATION</span>
          </div>
        </div>

        <div className="sidebar-label">COMMAND CENTRE</div>

        <Link href="/dashboard" className="nav-item active">
          <LayoutDashboard size={18} />
          <span>Executive Dashboard</span>
        </Link>

        <div className="sidebar-bottom">
          <div className="security-note">
            <ShieldCheck size={19} />
            <div>
              <strong>Protected Environment</strong>
              <span>
                Administrator access is verified at entry.
              </span>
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
          <button
            type="button"
            className="dashboard-back-button"
            onClick={() => {
              if (window.history.length > 1) {
                router.back();
              } else {
                router.push("/");
              }
            }}
          >
            <ArrowLeft size={16} />
            Back to Previous Section
          </button>

          <section className="welcome-panel">
            <div className="welcome-copy">
              <span className="welcome-tag">
                CENTRAL OPERATIONS
              </span>

              <h2>
                One command centre.
                <br />
                The entire VANTAGE X ecosystem.
              </h2>

              <p>
                Coordinate corporate operations, oversee connected
                platforms, monitor business performance and support
                informed executive decisions from one protected
                administration environment.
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
                Verified figures will appear as approved data
                connections become available.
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
                <article
                  className="overview-card"
                  key={item.label}
                >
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
              <span className="eyebrow">
                ENTERPRISE ADMINISTRATION
              </span>
              
<h2>Enterprise Administration Centre</h2>
<p>
  A unified command environment for managing VANTAGE X
  platforms, business operations, security and corporate services.
</p>
              
            </div>

            <span className="department-count">ADMINISTRATION WORKSPACES</span>
          </section>

          <section className="department-grid">
            {departments.map((department) => {
              const Icon = department.icon;

              return (
                <Link
                  href={department.route}
                  className="department-link"
                  key={department.name}
                >
                  <article className="department-card">
                   
<div className="department-card-top">
  <div className="department-icon">
    <Icon size={21} />
  </div>
</div>

<h3>{department.name}</h3>

<p>{department.description}</p>

<div className="department-status">
  <span className="pending-dot" />
  Integration pending
</div>

<div className="department-card-footer">
  <span>Open department workspace</span>
  <ArrowUpRight size={16} />
</div>
                    
                         </article>
                </Link>
              );
            })}
          </section>                 
          </section>

          <section className="bottom-grid">
            <article className="information-panel">
              <div className="panel-icon">
                <CheckCircle2 size={20} />
              </div>

              <div>
                <h3>Platform protection principles</h3>
                <p>
                  Existing VANTAGE X databases and portals remain
                  separate from this application until an authorized,
                  verified integration is established. This dashboard
                  does not independently modify existing records.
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
            <span>
              © {new Date().getFullYear()} VANTAGE X GROUP LTD
            </span>
            <span>
              Building Value. Creating Opportunities.
            </span>
            <span>
              SUPER ADMINISTRATION CENTRE
            </span>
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
  position: relative;
  background:
    radial-gradient(circle at top left, rgba(197,163,106,.12), transparent 35%),
    linear-gradient(180deg, #0d2031 0%, #091725 55%, #07131f 100%);
  color: #fff;
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid rgba(197,163,106,.16);
  box-shadow: 8px 0 30px rgba(9,23,37,.06);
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
          color: #e4c58e;
          background: #172d40;
          border-left: 3px solid #c5a36a;
          font-size: 13px;
          text-decoration: none;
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
  min-height: 88px;
  padding: 18px 4.2%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255,255,255,.94);
  border-bottom: 1px solid #e8e1d4;
  box-shadow: 0 5px 20px rgba(9,23,37,.025);
  position: relative;
  z-index: 2;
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
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(145deg, #142d42, #091725);
  color: #e4c58e;
  border: 1px solid rgba(197,163,106,.55);
  display: grid;
  place-items: center;
  font-size: 11px;
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(9,23,37,.12);
}


        .content {
          max-width: 1500px;
          margin: auto;
          padding: 24px 4.2%;
        }

        .dashboard-back-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          margin-bottom: 20px;
          border: 1px solid #c5a36a;
          border-radius: 6px;
          background: #fff;
          color: #091725;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
        }

        .dashboard-back-button:hover {
          background: #091725;
          color: #e4c58e;
        }

        
.welcome-panel {
  position: relative;
  min-height: 285px;
  padding: 46px 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  overflow: hidden;
  color: #fff;
  border: 1px solid rgba(197, 163, 106, 0.35);
  border-radius: 18px;
  background:
    radial-gradient(circle at 85% 20%, rgba(197, 163, 106, 0.16), transparent 30%),
    linear-gradient(125deg, #091725 0%, #142d42 65%, #203c50 100%);
  box-shadow: 0 18px 40px rgba(9, 23, 37, 0.13);
}

.welcome-copy {
  position: relative;
  z-index: 1;
  max-width: 720px;
}

.welcome-tag {
  display: inline-flex;
  align-items: center;
  padding: 8px 13px;
  border: 1px solid rgba(197, 163, 106, 0.4);
  border-radius: 30px;
  background: rgba(197, 163, 106, 0.09);
  color: #dfc18b;
  font-size: 9px;
  letter-spacing: 2px;
  font-weight: 700;
}

.welcome-panel h2 {
  margin: 18px 0 14px;
  color: #fff;
  font-family: Georgia, serif;
  font-size: clamp(28px, 3.2vw, 42px);
  line-height: 1.22;
  font-weight: 400;
}

.welcome-panel p {
  max-width: 680px;
  color: #c4d0d8;
  font-size: 12px;
  line-height: 1.9;
}

.welcome-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 13px 24px;
  margin-top: 25px;
  color: #dfc18b;
  font-size: 10px;
}

.welcome-emblem {
  width: 210px;
  height: 210px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border: 1px solid rgba(197, 163, 106, 0.35);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.025);
  box-shadow: 0 0 0 14px rgba(197, 163, 106, 0.035);
}

.emblem-ring {
  width: 150px;
  height: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px solid #c5a36a;
  border-radius: 50%;
  color: #c5a36a;
  background: rgba(9, 23, 37, 0.35);
}

.emblem-ring span {
  font-family: Georgia, serif;
  font-size: 52px;
}

.emblem-ring small {
  font-size: 8px;
  letter-spacing: 2px;
}


        .welcome-copy {
          max-width: 690px;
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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.2px;
  color: #92713e;
  background: #f8f3e9;
  border: 1px solid #e8d9bd;
  border-radius: 30px;
  padding: 9px 14px;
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
  position: relative;
  min-width: 0;
  padding: 23px;
  background: linear-gradient(145deg, #ffffff, #fcfbf8);
  border: 1px solid #e8e3d9;
  border-radius: 14px;
  box-shadow: 0 6px 20px rgba(9, 23, 37, 0.04);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.overview-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px rgba(9, 23, 37, 0.08);
}

.overview-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  color: #596875;
  font-size: 12px;
  font-weight: 600;
}

.overview-icon {
  width: 43px;
  height: 43px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border: 1px solid #eadfc9;
  border-radius: 12px;
  background: #faf5e9;
  color: #a17c43;
}

.overview-value {
  margin: 19px 0 13px;
  color: #091725;
  font-family: Georgia, serif;
  font-size: 36px;
  font-weight: 500;
  line-height: 1;
}


        .overview-description {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #92918a;
          font-size: 9px;
        }

        

.department-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  align-items: stretch;
  width: 100%;
}



        
.department-link {
  display: block;
  min-width: 0;
  height: 100%;
  color: inherit;
  text-decoration: none;
}


        

.department-card {
  position: relative;
  height: 100%;
  min-height: 235px;
  padding: 25px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background:
    radial-gradient(circle at top right, rgba(197,163,106,.10), transparent 38%),
    linear-gradient(145deg, #ffffff 0%, #f8f6f0 100%);
  border: 1px solid #e5dccb;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(9,23,37,.055);
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}

.department-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #091725, #c5a36a);
}

.department-link:hover .department-card {
  transform: translateY(-5px);
  box-shadow: 0 18px 38px rgba(9,23,37,.12);
  border-color: #c5a36a;
}


        
.department-link:hover .department-card {
  transform: translateY(-5px);
  box-shadow: 0 16px 34px rgba(9,23,37,.10);
  border-color: #c5a36a;
}


        .department-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        
.department-card-top .department-icon {
  width: 50px;
  height: 50px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: #e4c58e;
  background: linear-gradient(145deg, #17334a, #091725);
  border: 1px solid rgba(197,163,106,.45);
  box-shadow: 0 7px 17px rgba(9,23,37,.13);
  transition: transform .25s ease, box-shadow .25s ease;
}

.department-link:hover .department-icon {
  transform: translateY(-3px);
  box-shadow: 0 10px 22px rgba(9,23,37,.20);
}

.department-card h3 {
  font-family: Georgia, serif;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  margin: 20px 0 10px;
  color: #102438;
  letter-spacing: .1px;
}


        
.department-card p {
  color: #687785;
  font-size: 12px;
  line-height: 1.8;
  min-height: 44px;
  margin: 0;
}


        
.department-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #8b754e;
  background: #f7f2e8;
  border: 1px solid #eee3cf;
  border-radius: 30px;
  padding: 7px 11px;
  font-size: 10px;
  font-weight: 600;
  margin-top: 17px;
}


        
.pending-dot {
  width: 7px;
  height: 7px;
  flex-shrink: 0;
  background: #c5a36a;
  border-radius: 50%;
  box-shadow: 0 0 0 3px rgba(197,163,106,.14);
}


        
.department-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 19px;
  padding-top: 14px;
  border-top: 1px solid #eee8de;
  color: #987744;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .2px;
  transition: color .2s ease;
}

.department-link:hover .department-card-footer {
  color: #091725;
}


        .bottom-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
          margin-top: 30px;
        }

        .information-panel {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          background: #fff;
          border: 1px solid #ebe6dc;
          border-radius: 9px;
          padding: 22px;
        }

        .information-panel h3 {
          font-family: Georgia, serif;
          font-size: 15px;
          font-weight: 500;
          margin: 2px 0 8px;
        }

        .information-panel p {
          font-size: 10px;
          line-height: 1.8;
          color: #78818a;
          margin: 0;
        }

        .dashboard-footer {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 35px;
          padding: 20px 0 8px;
          border-top: 1px solid #e5dfd3;
          color: #89877f;
          font-size: 9px;
        }

        

@media (max-width: 1100px) {
  .overview-grid,
  .department-grid {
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
    font-size: 19px;
  }

  .admin-status {
    display: none;
  }

  .content {
    padding: 18px 5%;
  }

  .welcome-panel {
    padding: 28px 22px;
  }

  .welcome-emblem {
    display: none;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .department-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .bottom-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .overview-grid,
  .department-grid {
    grid-template-columns: 1fr;
  }

  .welcome-panel h2 {
    font-size: 27px;
  }

  .welcome-meta {
    flex-direction: column;
    gap: 10px;
  }

  .department-card {
    min-height: 190px;
  }

  .dashboard-footer {
    flex-direction: column;
  }
}

          .dashboard-footer {
            flex-direction: column;
          }
        }
        
/* Enterprise Administration heading */
.department-heading {
  margin-top: 42px;
  margin-bottom: 24px;
  padding: 24px 26px;
  background: linear-gradient(120deg, #ffffff, #f8f5ee);
  border: 1px solid #e9e0d0;
  border-left: 4px solid #c5a36a;
  border-radius: 12px;
}

.department-heading .eyebrow {
  color: #a17d45;
  font-size: 10px;
  letter-spacing: 2px;
}

.department-heading h2 {
  color: #102438;
  font-family: Georgia, serif;
  font-size: 26px;
  font-weight: 500;
  margin: 10px 0;
}

.department-heading p {
  color: #71808b;
  font-size: 12px;
  line-height: 1.8;
  margin: 0;
}

      `}</style>
    </main>
  );
}
