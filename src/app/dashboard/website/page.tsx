"use client";
import Link from "next/link";
import {
  ArrowLeft,
  Globe2,
  Building2,
  BriefcaseBusiness,
  FolderKanban,
  House,
  Image,
  Newspaper,
  MessageSquare,
  Search,
  Navigation,
  ChartNoAxesCombined,
  Settings,
  ShieldCheck,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

const managementAreas = [
  {
    icon: Building2,
    title: "Company Information",
    description: "Manage the corporate identity, company overview, leadership information and official business details.",
    status: "Integration pending",
  },
  {
    icon: BriefcaseBusiness,
    title: "Services Management",
    description: "Organise the services, business offerings and professional solutions presented on the website.",
    status: "Integration pending",
  },
  {
    icon: FolderKanban,
    title: "Projects Management",
    description: "Manage project descriptions, development updates, images and publication status.",
    status: "Integration pending",
  },
  {
    icon: House,
    title: "Properties Management",
    description: "Organise property listings, property information, availability and related enquiries.",
    status: "Integration pending",
  },
  {
    icon: Image,
    title: "Media & Banners",
    description: "Manage website images, promotional banners, visual assets and media collections.",
    status: "Integration pending",
  },
  {
    icon: Newspaper,
    title: "News & Announcements",
    description: "Prepare corporate announcements, publications, news updates and official statements.",
    status: "Integration pending",
  },
  {
    icon: MessageSquare,
    title: "Enquiries & Contacts",
    description: "Review website enquiries, contact submissions and incoming business requests.",
    status: "Integration pending",
  },
  {
    icon: Search,
    title: "SEO Management",
    description: "Manage search visibility, page descriptions, metadata and website indexing settings.",
    status: "Integration pending",
  },
  {
    icon: Navigation,
    title: "Navigation & Footer",
    description: "Manage website menus, navigation links, footer information and important website destinations.",
    status: "Integration pending",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Website Analytics",
    description: "Monitor visitor statistics, traffic sources, page engagement and website performance when tracking is connected.",
    status: "Integration pending",
  },
  {
    icon: Settings,
    title: "Website Configuration",
    description: "Manage approved website preferences, operational settings and publishing configurations.",
    status: "Integration pending",
  },
];

export default function WebsiteManagementPage() {
  return (
    <main className="website-management">
      <header className="workspace-header">
        <Link href="/dashboard" className="back-link">
          <ArrowLeft size={17} />
          Back to Executive Dashboard
        </Link>

        <div className="workspace-label">
          <Globe2 size={15} />
          CORPORATE WEBSITE OPERATIONS
        </div>

        <div className="workspace-hero">
          <div>
            <span className="eyebrow">VANTAGE X GROUP LTD</span>
            <h1>Website Management</h1>
            <p>
              A central workspace for managing the corporate digital
              presence of VANTAGE X GROUP LTD — Estates &amp; Co.
            </p>
          </div>

          <div className="hero-icon">
            <Globe2 size={48} strokeWidth={1.3} />
          </div>
        </div>
      </header>

      <section className="notice-panel">
        <div className="notice-icon">
          <ShieldCheck size={23} />
        </div>
        <div>
          <h3>Controlled Website Administration</h3>
          <p>
            This workspace is being prepared for secure website
            administration. Existing website content and systems will
            remain unchanged until their integrations are implemented
            and verified.
          </p>
        </div>
      </section>

      <section className="workspace-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">MANAGEMENT CENTRE</span>
            <h2>Website Operations</h2>
            <p>
              The management areas planned for the corporate website.
            </p>
          </div>
          <span className="area-count">11 MANAGEMENT AREAS</span>
        </div>

        
<div className="management-grid">
  {managementAreas.map((area) => {
    const Icon = area.icon;

    const cardContent = (
      <>
        <div className="card-top">
          <div className="area-icon">
            <Icon size={22} />
          </div>
          <ArrowUpRight
            size={17}
            className="card-arrow"
          />
        </div>

        <h3>{area.title}</h3>
        <p>{area.description}</p>

        <div className="card-bottom">
          <span className="pending-dot" />
          <span>{area.status}</span>
        </div>
      </>
    );

    if (
  [
    "Company Information",
    "Services Management",
    "Projects Management",
    "Properties Management",
  ].includes(area.title)
) {
  return (
    <Link
      href={
        area.title === "Company Information"
          ? "/dashboard/website/company-information"
          : area.title === "Services Management"
            ? "/dashboard/website/services"
            : area.title === "Projects Management"
              ? "/dashboard/website/projects"
              : "/dashboard/website/properties"
      }
      
{managementAreas.map((area) => {
  const Icon = area.icon;

  const cardContent = (
    <>
      <div className="card-top">
        <div className="area-icon">
          <Icon size={22} />
        </div>

        <ArrowUpRight
          size={17}
          className="card-arrow"
        />
      </div>

      <h3>{area.title}</h3>
      <p>{area.description}</p>

      <div className="card-bottom">
        <span className="pending-dot" />
        <span>{area.status}</span>
      </div>
    </>
  );

  const pageRoutes: Record<string, string> = {
    "Company Information":
      "/dashboard/website/company-information",

    "Services Management":
      "/dashboard/website/services",

    "Projects Management":
      "/dashboard/website/projects",

    "Properties Management":
      "/dashboard/website/properties",

    "Media & Banners":
      "/dashboard/website/media",
  };

  const route = pageRoutes[area.title];

  if (route) {
    return (
      <Link
        href={route}
        className="management-card management-card-link"
        key={area.title}
      >
        {cardContent}
      </Link>
    );
  }

  return (
    <article
      className="management-card"
      key={area.title}
    >
      {cardContent}
    </article>
  );
})}
      
      className="management-card management-card-link"
      key={area.title}
    >
      {cardContent}
    </Link>
  );
    }
      return (
        <Link
          href={
  area.title === "Company Information"
    ? "/dashboard/website/company-information"
    : area.title === "Services Management"
      ? "/dashboard/website/services"
      : "/dashboard/website/projects"
          }
          className="management-card management-card-link"
          key={area.title}
        >
          {cardContent}
        </Link>
      );
    }

    return (
      <article className="management-card" key={area.title}>
        {cardContent}
      </article>
    );
  })}
</div>
        
      </section>

      <section className="operations-footer">
        <div className="footer-icon">
          <Clock3 size={21} />
        </div>
        <div>
          <h3>Integration and Verification</h3>
          <p>
            Management actions, publishing controls, website analytics
            and content synchronisation will be activated only after
            their respective secure integrations are completed.
          </p>
        </div>
      </section>

      <footer className="page-footer">
        <span>VANTAGE X GROUP LTD</span>
        <span>SUPER ADMINISTRATION CENTRE</span>
      </footer>

      <style jsx>{`
        .website-management {
          min-height: 100vh;
          padding: 34px;
          color: #182536;
          background: #f7f5ef;
        }

        .workspace-header {
          max-width: 1250px;
          margin: 0 auto;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #7c6848;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 34px;
        }

        .workspace-label {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #a3834e;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .workspace-hero {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
          margin-top: 19px;
          padding: 38px;
          border-radius: 18px;
          background: #091725;
          color: #fff;
        }

        .eyebrow {
          color: #c5a36a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .workspace-hero h1 {
          margin: 12px 0;
          font-family: Georgia, serif;
          font-size: clamp(30px, 5vw, 43px);
          font-weight: 500;
        }

        .workspace-hero p {
          max-width: 620px;
          color: #c1cbd3;
          font-size: 14px;
          line-height: 1.8;
        }

        .hero-icon {
          display: grid;
          place-items: center;
          width: 100px;
          height: 100px;
          flex-shrink: 0;
          color: #c5a36a;
          border: 1px solid #66583e;
          border-radius: 50%;
        }

        .notice-panel,
        .operations-footer {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          max-width: 1250px;
          margin: 25px auto;
          padding: 22px;
          border: 1px solid #e5dfd2;
          border-radius: 13px;
          background: #fff;
        }

        .notice-icon,
        .footer-icon {
          display: grid;
          place-items: center;
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          color: #a3834e;
          background: #f5efe3;
          border-radius: 11px;
        }

        .notice-panel h3,
        .operations-footer h3 {
          margin: 2px 0 7px;
          font-size: 15px;
        }

        .notice-panel p,
        .operations-footer p {
          margin: 0;
          color: #687382;
          font-size: 13px;
          line-height: 1.8;
        }

        .workspace-section {
          max-width: 1250px;
          margin: 48px auto 0;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 22px;
        }

        .section-heading h2 {
          margin: 9px 0 6px;
          font-family: Georgia, serif;
          font-size: 27px;
          font-weight: 500;
        }

        .section-heading p {
          margin: 0;
          color: #75808d;
          font-size: 13px;
        }

        .area-count {
          color: #8a7047;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .management-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 17px;
        }

        .management-card {
          display: flex;
          flex-direction: column;
          min-height: 215px;
          padding: 22px;
          border: 1px solid #e9e4da;
          border-radius: 14px;
          background: #fff;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .management-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px #0917250d;
        }

        .management-card-link {
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

.management-card-link:focus-visible {
  outline: 3px solid #c5a36a;
  outline-offset: 4px;
}

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .area-icon {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          color: #a3834e;
          background: #f5efe3;
          border-radius: 12px;
        }

        .card-arrow {
          color: #a4a9af;
        }

        .management-card h3 {
          margin: 20px 0 9px;
          font-size: 15px;
        }

        .management-card p {
          flex: 1;
          margin: 0;
          color: #75808d;
          font-size: 12px;
          line-height: 1.8;
        }

        .card-bottom {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 19px;
          padding-top: 13px;
          border-top: 1px solid #f0ede7;
          color: #8b795c;
          font-size: 10px;
          font-weight: 700;
        }

        .pending-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #c5a36a;
        }

        .operations-footer {
          margin-top: 35px;
        }

        .page-footer {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          max-width: 1250px;
          margin: 45px auto 0;
          padding-top: 20px;
          border-top: 1px solid #e3ded4;
          color: #8b929a;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        @media (max-width: 900px) {
          .management-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .website-management {
            padding: 19px 14px;
          }

          .workspace-hero {
            padding: 26px 21px;
          }

          .hero-icon {
            width: 65px;
            height: 65px;
          }

          .hero-icon :global(svg) {
            width: 32px;
          }

          .management-grid {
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
        .management-card-link {
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

.management-card-link:focus-visible {
  outline: 3px solid #c5a36a;
  outline-offset: 4px;
}
      `}</style>
    </main>
  );
      }
