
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
    description: "Manage approved corporate logos and brand identity assets.",
    icon: Layers3,
  },
  {
    title: "CEO & Leadership Portraits",
    description: "Organise official executive portraits and leadership photographs.",
    icon: UserRound,
  },
  {
    title: "Website Hero Banners",
    description: "Prepare prominent banners for the homepage and important website sections.",
    icon: PanelsTopLeft,
  },
  {
    title: "Promotional Graphics",
    description: "Organise approved campaign graphics, announcements and promotional designs.",
    icon: ImagePlus,
  },
  {
    title: "Project & Property Gallery",
    description: "Prepare visual collections for company projects and property listings.",
    icon: Images,
  },
  {
    title: "General Media Library",
    description: "Establish a central catalogue for other approved corporate media.",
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
        <Link href="/dashboard/website" className="workspace-back-link">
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
            website banners, promotional graphics and approved media assets.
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
              This is currently an administrative interface prototype.
              It does not upload, replace, delete or publish files.
              Existing website images and storage records remain untouched.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">CORPORATE MEDIA LIBRARY</span>
              <h2>Media Categories</h2>
              <p>A structured classification system for company visual assets.</p>
            </div>
            <span className="workspace-count">06 CATEGORIES</span>
          </div>

          <div className="workspace-card-grid">
            {mediaCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article className="workspace-card" key={category.title}>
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
              <span className="workspace-kicker">MEDIA ADMINISTRATION</span>
              <h2>Proposed Media Controls</h2>
              <p>Information and controls planned for each media record.</p>
            </div>
          </div>

          <div className="media-controls-grid">
            {mediaControls.map((control) => (
              <div className="media-control-item" key={control}>
                <span className="media-control-check">✓</span>
                {control}
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">DISPLAY ENVIRONMENTS</span>
              <h2>Website Media Placement</h2>
              <p>Identify where approved visual assets may eventually appear.</p>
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
            <span className="workspace-kicker">FUTURE UPLOAD CENTRE</span>
            <h2>Centralised Media Upload</h2>
            <p>
              The next integration stage will introduce authorised file
              uploads, image previews, file validation, storage controls,
              media replacement and publication approval. Existing storage
              configuration will be inspected before any connection is made.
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
    </main>
  );
      }
