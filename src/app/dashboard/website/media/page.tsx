
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Image,
  Images,
  ImagePlus,
  Monitor,
  UserRound,
  PanelsTopLeft,
  ShieldCheck,
  Clock3,
  Upload,
  Layers3,
} from "lucide-react";

const mediaCategories = [
  {
    title: "Company Logo",
    description:
      "Manage approved corporate logos and brand identity assets.",
    icon: Layers3,
  },
  {
    title: "CEO & Leadership Portraits",
    description:
      "Organise official executive portraits and leadership photographs.",
    icon: UserRound,
  },
  {
    title: "Website Hero Banners",
    description:
      "Prepare prominent banners for the homepage and important website sections.",
    icon: PanelsTopLeft,
  },
  {
    title: "Promotional Graphics",
    description:
      "Organise approved campaign graphics, announcements and promotional designs.",
    icon: ImagePlus,
  },
  {
    title: "Project & Property Gallery",
    description:
      "Prepare visual collections for company projects and property listings.",
    icon: Images,
  },
  {
    title: "General Media Library",
    description:
      "Establish a central catalogue for other approved corporate media.",
    icon: Image,
  },
];

const mediaControls = [
  "Image title and description",
  "Media category and classification",
  "File format and dimensions",
  "Image preview and review",
  "Upload ownership and timestamps",
  "Publication approval status",
  "Alternative text for accessibility",
  "Media replacement and archive history",
];

export default function MediaManagementPage() {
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
            <Image size={15} />
            WEBSITE MANAGEMENT
          </div>

          <h1>Media & Banners Management</h1>

          <p>
            A central media administration workspace for organising
            the visual identity of VANTAGE X GROUP LTD. Prepare the
            structure for corporate images, executive portraits,
            website banners, promotional graphics and approved
            media assets.
          </p>

          <div className="workspace-status">
            <span className="workspace-status-dot" />
            Workspace created — media storage connection pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={22} />

          <div>
            <h3>Secure media administration</h3>
            <p>
              This is currently an administrative interface
              prototype. It does not upload, replace, delete or
              publish files. Existing website images and storage
              records remain untouched.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                CORPORATE MEDIA LIBRARY
              </span>
              <h2>Media Categories</h2>
              <p>
                A structured classification system for company
                visual assets.
              </p>
            </div>

            <span className="workspace-count">
              06 CATEGORIES
            </span>
          </div>

          <div className="workspace-card-grid">
            {mediaCategories.map((category) => {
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
                MEDIA ADMINISTRATION
              </span>
              <h2>Proposed Media Controls</h2>
              <p>
                Information and controls planned for each media
                record.
              </p>
            </div>
          </div>

          <div className="media-controls-grid">
            {mediaControls.map((control) => (
              <div
                className="media-control-item"
                key={control}
              >
                <span className="media-control-check">✓</span>
                {control}
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                DISPLAY ENVIRONMENTS
              </span>
              <h2>Website Media Placement</h2>
              <p>
                Identify where approved visual assets may eventually
                appear.
              </p>
            </div>
          </div>

          <div className="media-display-grid">
            <div className="media-display-card">
              <Monitor size={22} />
              <h3>Homepage</h3>
              <p>Corporate hero imagery and featured visual content.</p>
            </div>

            <div className="media-display-card">
              <PanelsTopLeft size={22} />
              <h3>Company Profile</h3>
              <p>Leadership portraits, brand graphics and company imagery.</p>
            </div>

            <div className="media-display-card">
              <Images size={22} />
              <h3>Projects & Properties</h3>
              <p>Project photographs and approved property galleries.</p>
            </div>
          </div>
        </section>

        <section className="media-upload-placeholder">
          <div className="media-upload-icon">
            <Upload size={27} />
          </div>

          <div>
            <span className="workspace-kicker">
              FUTURE UPLOAD CENTRE
            </span>

            <h2>Centralised Media Upload</h2>

            <p>
              The next integration stage will introduce authorised
              file uploads, image previews, file validation, storage
              controls, media replacement and publication approval.
              Existing storage configuration will be inspected
              before any connection is made.
            </p>

            <span className="media-upload-status">
              Upload functionality not yet enabled
            </span>
          </div>
        </section>

        <footer className="workspace-footer">
          <div>
            <strong>VANTAGE X GROUP LTD</strong>
            <span>Building Value. Creating Opportunities.</span>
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
          font-size: clamp(29px, 5vw, 46px);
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
          gap: 15px;
          align-items: flex-start;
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
        .media-upload-placeholder h2 {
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
        .media-upload-icon {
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

        .media-controls-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          background: white;
          border: 1px solid #eae6de;
          border-radius: 14px;
          padding: 23px;
        }

        .media-control-item {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 9px 0;
          color: #536071;
          font-size: 12px;
        }

        .media-control-check {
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

        .media-display-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .media-display-card {
          background: white;
          border: 1px solid #eae6de;
          border-radius: 14px;
          padding: 23px;
          color: #a17d43;
        }

        .media-display-card h3 {
          color: #263446;
          font-size: 14px;
          margin: 16px 0 8px;
        }

        .media-display-card p {
          color: #788392;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .media-upload-placeholder {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          background: white;
          border: 1px solid #e9e3d8;
          border-radius: 15px;
          padding: 27px;
          margin-top: 43px;
        }

        .media-upload-placeholder p {
          color: #6e7988;
          font-size: 12px;
          line-height: 1.9;
          max-width: 760px;
        }

        .media-upload-status {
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

        @media (max-width: 800px) {
          .workspace-card-grid,
          .media-display-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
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
          .media-controls-grid,
          .media-display-grid {
            grid-template-columns: 1fr;
          }

          .workspace-section-heading,
          .workspace-footer {
            align-items: flex-start;
            flex-direction: column;
          }

          .media-upload-placeholder {
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
}
