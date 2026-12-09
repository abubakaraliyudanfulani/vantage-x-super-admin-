
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Newspaper,
  Megaphone,
  FileText,
  CalendarDays,
  Bell,
  ShieldCheck,
  Clock3,
  Globe,
  PenLine,
} from "lucide-react";

const contentCategories = [
  {
    title: "Company News",
    description:
      "Corporate developments, milestones, achievements and official company updates.",
    icon: Newspaper,
  },
  {
    title: "Public Announcements",
    description:
      "Official notices, important messages and public communications.",
    icon: Megaphone,
  },
  {
    title: "Business Updates",
    description:
      "Business activities, strategic developments and organisational progress.",
    icon: Globe,
  },
  {
    title: "Investment Updates",
    description:
      "Approved investment-related information and project announcements.",
    icon: FileText,
  },
  {
    title: "Events & Activities",
    description:
      "Company events, programmes, meetings and important activities.",
    icon: CalendarDays,
  },
  {
    title: "Notifications",
    description:
      "Important updates intended for relevant website audiences.",
    icon: Bell,
  },
];

const publicationStages = [
  "Draft",
  "Under Review",
  "Approved",
  "Published",
  "Archived",
];

const contentFields = [
  "News title and summary",
  "Full article content",
  "Featured image",
  "Content category",
  "Author and editor",
  "Creation and publication dates",
  "Review and approval records",
  "Publication visibility",
];

export default function NewsManagementPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/website"
          className="workspace-back-link"
        >
          <ArrowLeft size={17} />
          Back to Website Management
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            <Newspaper size={15} />
            WEBSITE MANAGEMENT
          </div>

          <h1>News & Announcements</h1>

          <p>
            A central editorial administration workspace for
            VANTAGE X GROUP LTD. Organise corporate news,
            announcements, business developments, investment
            updates and official communications.
          </p>

          <div className="workspace-status">
            <span className="workspace-status-dot" />
            Workspace created — publishing connection pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={22} />

          <div>
            <h3>Controlled corporate publishing</h3>
            <p>
              This page currently provides an administrative
              structure only. It does not create, edit, publish
              or delete articles. No existing website content
              or database records have been changed.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                EDITORIAL ORGANISATION
              </span>

              <h2>Content Categories</h2>

              <p>
                Organise company communications into clear
                editorial categories.
              </p>
            </div>

            <span className="workspace-count">
              06 CATEGORIES
            </span>
          </div>

          <div className="workspace-card-grid">
            {contentCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  className="workspace-card"
                  key={category.title}
                >
                  <div className="workspace-card-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <div className="workspace-card-footer">
                    <span className="workspace-pending-dot" />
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
                PUBLICATION WORKFLOW
              </span>

              <h2>Editorial Approval Process</h2>

              <p>
                Proposed stages for managing company
                communications responsibly.
              </p>
            </div>
          </div>

          <div className="publication-stages">
            {publicationStages.map((stage, index) => (
              <div
                className="publication-stage"
                key={stage}
              >
                <span className="stage-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{stage}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CONTENT RECORDS
              </span>

              <h2>Article Information Structure</h2>

              <p>
                Information planned for each future news
                or announcement record.
              </p>
            </div>
          </div>

          <div className="content-fields-grid">
            {contentFields.map((field) => (
              <div
                className="content-field"
                key={field}
              >
                <span>✓</span>
                {field}
              </div>
            ))}
          </div>
        </section>

        <section className="editorial-feature">
          <div className="editorial-feature-icon">
            <PenLine size={25} />
          </div>

          <div>
            <span className="workspace-kicker">
              FUTURE EDITORIAL CENTRE
            </span>

            <h2>Corporate Publishing Studio</h2>

            <p>
              The planned publishing system will support
              article creation, editing, image attachment,
              draft saving, editorial review, approval,
              scheduled publication and content archiving.
              Access will depend on verified administrator
              permissions.
            </p>

            <span className="editorial-status">
              Publishing tools not yet enabled
            </span>
          </div>
        </section>

        <footer className="workspace-footer">
          <div>
            <strong>VANTAGE X GROUP LTD</strong>
            <span>
              Building Value. Creating Opportunities.
            </span>
          </div>

          <div className="workspace-footer-note">
            <Clock3 size={15} />
            <span>Prepared for future system integration</span>
          </div>
        </footer>
      </div>

      <style jsx>{`
        .workspace-page {
          min-height: 100vh;
          background: #f7f5ef;
          color: #172333;
          padding: 35px 22px 55px;
        }

        .workspace-container {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
        }

        .workspace-back-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #526071;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 28px;
        }

        .workspace-hero {
          background: #091725;
          color: white;
          border-radius: 19px;
          padding: 48px;
        }

        .workspace-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #d7b77e;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .workspace-hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(30px, 5vw, 46px);
          font-weight: 500;
          line-height: 1.2;
          margin: 22px 0 15px;
        }

        .workspace-hero p {
          max-width: 720px;
          color: #c1cbd5;
          font-size: 14px;
          line-height: 1.9;
        }

        .workspace-status {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: 17px;
          padding: 10px 13px;
          border-radius: 30px;
          background: rgba(255,255,255,0.08);
          color: #e9d7b7;
          font-size: 11px;
          font-weight: 700;
        }

        .workspace-status-dot,
        .workspace-pending-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
          background: #c5a36a;
        }

        .workspace-notice {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          background: white;
          border: 1px solid #e8e3d9;
          border-radius: 13px;
          padding: 21px;
          margin-top: 22px;
          color: #9a783f;
        }

        .workspace-notice h3 {
          color: #263446;
          font-size: 14px;
          margin: 0 0 7px;
        }

        .workspace-notice p {
          color: #697586;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .workspace-section {
          margin-top: 43px;
        }

        .workspace-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 15px;
          margin-bottom: 19px;
        }

        .workspace-kicker {
          color: #a17d43;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.8px;
        }

        .workspace-section-heading h2,
        .editorial-feature h2 {
          color: #172333;
          font-family: Georgia, serif;
          font-size: 25px;
          font-weight: 500;
          margin: 8px 0;
        }

        .workspace-section-heading p {
          color: #778191;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
        }

        .workspace-count {
          color: #9b7a46;
          font-size: 10px;
          font-weight: 800;
        }

        .workspace-card-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 17px;
        }

        .workspace-card {
          background: white;
          border: 1px solid #eae6de;
          border-radius: 14px;
          padding: 24px;
          min-height: 215px;
        }

        .workspace-card-icon,
        .editorial-feature-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 45px;
          height: 45px;
          border-radius: 12px;
          background: #f5efe4;
          color: #a17d43;
        }

        .workspace-card h3 {
          color: #243244;
          font-size: 15px;
          margin: 19px 0 9px;
        }

        .workspace-card p {
          color: #788392;
          font-size: 12px;
          line-height: 1.8;
          min-height: 65px;
        }

        .workspace-card-footer {
          display: flex;
          align-items: center;
          gap: 8px;
          border-top: 1px solid #eeeae3;
          padding-top: 14px;
          margin-top: 15px;
          color: #8b795d;
          font-size: 10px;
          font-weight: 700;
        }

        .publication-stages {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 12px;
        }

        .publication-stage {
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: white;
          border: 1px solid #eae6de;
          border-radius: 13px;
          padding: 18px;
          color: #536071;
          font-size: 12px;
          font-weight: 700;
        }

        .stage-number {
          color: #a17d43;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .content-fields-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          background: white;
          border: 1px solid #eae6de;
          border-radius: 14px;
          padding: 23px;
        }

        .content-field {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 9px 0;
          color: #536071;
          font-size: 12px;
        }

        .content-field span {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #f5efe4;
          color: #9b7a46;
          font-weight: 800;
        }

        .editorial-feature {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          background: white;
          border: 1px solid #e9e3d8;
          border-radius: 15px;
          padding: 27px;
          margin-top: 43px;
        }

        .editorial-feature p {
          color: #6e7988;
          font-size: 12px;
          line-height: 1.9;
          max-width: 760px;
        }

        .editorial-status {
          display: inline-block;
          color: #96733d;
          background: #f6f0e5;
          border-radius: 20px;
          padding: 8px 12px;
          font-size: 10px;
          font-weight: 700;
        }

        .workspace-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          border-top: 1px solid #e5e0d7;
          margin-top: 45px;
          padding-top: 24px;
        }

        .workspace-footer strong,
        .workspace-footer span {
          display: block;
        }

        .workspace-footer strong {
          color: #263446;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .workspace-footer span {
          color: #87909b;
          font-size: 10px;
          margin-top: 5px;
        }

        .workspace-footer-note {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #87909b;
        }

        @media (max-width: 850px) {
          .workspace-card-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .publication-stages {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 560px) {
          .workspace-page {
            padding: 23px 14px 40px;
          }

          .workspace-hero {
            padding: 30px 23px;
          }

          .workspace-card-grid,
          .publication-stages,
          .content-fields-grid {
            grid-template-columns: 1fr;
          }

          .workspace-section-heading,
          .workspace-footer {
            align-items: flex-start;
            flex-direction: column;
          }

          .editorial-feature {
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
                }
