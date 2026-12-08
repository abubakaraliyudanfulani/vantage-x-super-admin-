
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  FolderKanban,
  Building2,
  ShieldCheck,
  MapPin,
  CalendarDays,
  Clock3,
  Layers3,
  Image as ImageIcon,
} from "lucide-react";

const projects = [
  {
    name: "VANTAGE X Corporate Headquarters",
    category: "Corporate Development",
    location: "Kano State, Nigeria",
    stage: "Concept Development",
    description:
      "A proposed corporate headquarters representing the long-term vision, identity and ambitions of VANTAGE X GROUP LTD.",
  },
  {
    name: "VANTAGE X Premium Real Estate Development",
    category: "Real Estate",
    location: "Kano State, Nigeria",
    stage: "Planning",
    description:
      "A proposed property development initiative focused on quality, functionality and sustainable real estate value.",
  },
  {
    name: "VANTAGE X Investment Portfolio",
    category: "Investment",
    location: "Nigeria",
    stage: "Strategic Planning",
    description:
      "A proposed framework for identifying, evaluating and managing strategic business and investment opportunities.",
  },
];

export default function ProjectsManagementPage() {
  return (
    <main className="projects-page">
      <header className="topbar">
        <Link href="/dashboard/website" className="back-link">
          <ArrowLeft size={17} />
          Back to Website Management
        </Link>
        <span>VANTAGE X GROUP LTD · PROJECT OPERATIONS</span>
      </header>

      <section className="hero">
        <div className="hero-icon">
          <FolderKanban size={32} />
        </div>
        <p className="eyebrow">PROJECT OVERSIGHT</p>
        <h1>Projects Management</h1>
        <p>
          A central workspace for organising project information,
          development stages, project documentation and future
          publication across the VANTAGE X corporate website.
        </p>
      </section>

      <section className="notice">
        <ShieldCheck size={22} />
        <div>
          <strong>Administrative and Data Protection Notice</strong>
          <p>
            The records below are illustrative planning entries.
            They are not verified live company projects and are not
            connected to the existing project database. No existing
            project records have been modified.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PROJECT DIRECTORY</p>
            <h2>Project Portfolio Overview</h2>
            <p>Illustrative project categories and development stages.</p>
          </div>
          <span>{projects.length} sample records</span>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-image">
                <ImageIcon size={34} />
                <span>Project image not uploaded</span>
              </div>

              <div className="project-content">
                <span className="category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-meta">
                  <span>
                    <MapPin size={14} />
                    {project.location}
                  </span>
                  <span>
                    <Layers3 size={14} />
                    {project.stage}
                  </span>
                </div>

                <div className="project-status">
                  <Clock3 size={14} />
                  Illustrative record · Not published
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="capabilities">
        <div className="capability-icon">
          <Building2 size={25} />
        </div>
        <div>
          <h3>Planned Project Administration Features</h3>
          <p>
            Project creation, editing, development progress,
            image uploads, document management, approval workflows
            and controlled publication will be introduced after
            the data source and permissions are verified.
          </p>
        </div>
      </section>

      <footer>
        <span>VANTAGE X GROUP LTD</span>
        <span>BUILDING VALUE. CREATING OPPORTUNITIES.</span>
      </footer>

      <style jsx>{`
        .projects-page {
          min-height: 100vh;
          padding: 32px;
          background: #f7f5ef;
          color: #091725;
        }

        .topbar {
          max-width: 1250px;
          margin: 0 auto 38px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          color: #92764c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #5e6a75;
          text-decoration: none;
          font-size: 13px;
          letter-spacing: 0;
        }

        .hero {
          max-width: 1250px;
          margin: auto;
          padding: 42px;
          border-radius: 20px;
          background: linear-gradient(125deg, #091725, #1b374b);
          color: white;
        }

        .hero-icon {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          border: 1px solid #c5a36a;
          border-radius: 15px;
          color: #c5a36a;
        }

        .eyebrow {
          margin: 23px 0 9px;
          color: #b9955c;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        h1 {
          margin: 0 0 14px;
          font-family: Georgia, serif;
          font-size: clamp(30px, 5vw, 46px);
          font-weight: 500;
        }

        .hero > p:last-child {
          max-width: 720px;
          color: #d1dbe2;
          font-size: 14px;
          line-height: 1.8;
        }

        .notice {
          max-width: 1250px;
          margin: 25px auto;
          padding: 21px;
          display: flex;
          align-items: flex-start;
          gap: 15px;
          border: 1px solid #e7dcc5;
          border-radius: 13px;
          background: #fffaf0;
          color: #9a7947;
        }

        .notice strong {
          color: #26394a;
          font-size: 13px;
        }

        .notice p {
          margin: 7px 0 0;
          color: #687382;
          font-size: 12px;
          line-height: 1.8;
        }

        .content-section {
          max-width: 1250px;
          margin: 48px auto;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 23px;
        }

        .section-heading .eyebrow {
          margin: 0 0 9px;
        }

        .section-heading h2 {
          margin: 0 0 8px;
          font-family: Georgia, serif;
          font-size: 27px;
          font-weight: 500;
        }

        .section-heading p,
        .section-heading > span {
          color: #75808d;
          font-size: 12px;
        }

        .project-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .project-card {
          min-width: 0;
          overflow: hidden;
          border: 1px solid #e9e4da;
          border-radius: 15px;
          background: white;
        }

        .project-image {
          min-height: 155px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: linear-gradient(135deg, #e9e4d9, #f7f5ef);
          color: #a3834e;
          font-size: 11px;
        }

        .project-content {
          padding: 23px;
        }

        .category {
          color: #a3834e;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .project-content h3 {
          margin: 11px 0;
          font-size: 16px;
          line-height: 1.5;
        }

        .project-content > p {
          min-height: 85px;
          color: #75808d;
          font-size: 12px;
          line-height: 1.8;
        }

        .project-meta {
          display: flex;
          flex-direction: column;
          gap: 11px;
          margin-top: 18px;
          padding-top: 16px;
          border-top: 1px solid #f0ede7;
        }

        .project-meta span {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #687382;
          font-size: 11px;
        }

        .project-status {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 17px;
          color: #92764c;
          font-size: 10px;
          font-weight: 700;
        }

        .capabilities {
          max-width: 1250px;
          margin: 35px auto;
          padding: 24px;
          display: flex;
          align-items: flex-start;
          gap: 17px;
          border: 1px solid #e8e4da;
          border-radius: 15px;
          background: white;
        }

        .capability-icon {
          color: #a3834e;
        }

        .capabilities h3 {
          margin: 0 0 8px;
          font-size: 14px;
        }

        .capabilities p {
          margin: 0;
          color: #75808d;
          font-size: 12px;
          line-height: 1.8;
        }

        footer {
          max-width: 1250px;
          margin: 45px auto 0;
          padding-top: 20px;
          border-top: 1px solid #e3ded4;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          color: #8b929a;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        @media (max-width: 900px) {
          .project-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .projects-page {
            padding: 19px 14px;
          }

          .hero {
            padding: 28px 22px;
          }

          .project-grid {
            grid-template-columns: 1fr;
          }

          .capabilities {
            flex-direction: column;
          }

          footer {
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
                                                      }
