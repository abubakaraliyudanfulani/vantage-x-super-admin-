
import Link from "next/link";
import {
  ArrowLeft,
  Menu,
  LayoutGrid,
  Link2,
  PanelBottom,
  Globe,
  ShieldCheck,
  Building2,
  Users,
  BriefcaseBusiness,
  Mail,
  Settings2,
} from "lucide-react";

const navigationAreas = [
  {
    title: "Main Navigation",
    description:
      "Organise the primary navigation links displayed across the corporate website.",
    icon: Menu,
  },
  {
    title: "Website Pages",
    description:
      "Maintain a structured overview of important public website destinations.",
    icon: LayoutGrid,
  },
  {
    title: "Portal Access Links",
    description:
      "Organise access links for the Investor, Client and Partnership portals.",
    icon: Link2,
  },
  {
    title: "Website Footer",
    description:
      "Plan the footer structure, supporting links and corporate information.",
    icon: PanelBottom,
  },
];

const proposedMenu = [
  "Home",
  "About VANTAGE X",
  "Our Services",
  "Projects",
  "Properties",
  "Investor Portal",
  "Client Portal",
  "Partnership Portal",
  "VANTAGE X Community",
  "Contact",
];

const footerGroups = [
  {
    title: "Corporate Information",
    links: [
      "About the Company",
      "Our Mission and Vision",
      "Leadership",
    ],
  },
  {
    title: "Business & Services",
    links: [
      "Real Estate",
      "Investment",
      "Business Development",
      "Corporate Services",
    ],
  },
  {
    title: "Digital Platforms",
    links: [
      "Investor Portal",
      "Client Portal",
      "Partnership Portal",
      "VANTAGE X Community",
    ],
  },
  {
    title: "Contact & Support",
    links: [
      "Contact Us",
      "Email",
      "WhatsApp",
      "Privacy Policy",
    ],
  },
];

export default function NavigationManagementPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/website"
          className="workspace-back"
        >
          <ArrowLeft size={17} />
          Back to Website Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            WEBSITE MANAGEMENT / SITE STRUCTURE
          </div>

          <h1>Navigation & Footer</h1>

          <p>
            A central workspace for organising the structure,
            navigation experience and corporate information
            displayed throughout the official VANTAGE X GROUP LTD
            website.
          </p>

          <div className="workspace-status">
            <span />
            Website structure administration — integration pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <strong>Website integrity and access control</strong>
            <p>
              This workspace currently displays a proposed
              navigation structure. It is not connected to the
              live corporate website menu or footer. No public
              links or website settings are being changed.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                SITE ARCHITECTURE
              </span>
              <h2>Navigation management areas</h2>
              <p>
                Organise the principal structural components
                of the corporate website.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {navigationAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  className="management-card"
                  key={area.title}
                >
                  <div className="card-top">
                    <div className="area-icon">
                      <Icon size={22} />
                    </div>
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
                PROPOSED WEBSITE MENU
              </span>
              <h2>Main navigation structure</h2>
              <p>
                An illustrative menu structure for the
                VANTAGE X corporate website.
              </p>
            </div>
          </div>

          <div className="information-panel">
            {proposedMenu.map((item, index) => (
              <div
                className="information-row"
                key={item}
              >
                <span className="workflow-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CORPORATE FOOTER
              </span>
              <h2>Proposed footer organisation</h2>
              <p>
                A structured footer that helps visitors find
                essential company information and services.
              </p>
            </div>
          </div>

          <div className="management-grid">
            {footerGroups.map((group) => (
              <article
                className="management-card"
                key={group.title}
              >
                <div className="card-top">
                  <div className="area-icon">
                    {group.title === "Corporate Information" ? (
                      <Building2 size={22} />
                    ) : group.title === "Business & Services" ? (
                      <BriefcaseBusiness size={22} />
                    ) : group.title === "Digital Platforms" ? (
                      <Users size={22} />
                    ) : (
                      <Mail size={22} />
                    )}
                  </div>
                </div>

                <h3>{group.title}</h3>

                <div className="information-panel">
                  {group.links.map((item) => (
                    <div
                      className="information-row"
                      key={item}
                    >
                      <Link2 size={15} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-empty">
          <Settings2 size={34} />

          <h2>Navigation controls are awaiting connection</h2>

          <p>
            Future functionality will include controlled menu
            editing, link validation, ordering, preview,
            approval and publishing. Changes to the public
            website will require appropriate authorisation.
          </p>
        </section>

        <footer className="workspace-footer">
          <span>VANTAGE X GROUP LTD — Estates & Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </footer>
      </div>
    </main>
  );
                }
