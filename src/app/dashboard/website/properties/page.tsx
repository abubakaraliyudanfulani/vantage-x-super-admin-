
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  House,
  MapPin,
  Building2,
  Plus,
  Search,
  ShieldCheck,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

const propertyCategories = [
  {
    title: "Residential Properties",
    description:
      "Manage houses, apartments, estates and other residential property records.",
    icon: House,
  },
  {
    title: "Commercial Properties",
    description:
      "Organise offices, retail spaces, commercial buildings and business premises.",
    icon: Building2,
  },
  {
    title: "Land & Development Sites",
    description:
      "Maintain records of land, development plots and potential project locations.",
    icon: MapPin,
  },
];

const propertyStatuses = [
  "Available",
  "Under Review",
  "Reserved",
  "Sold",
  "Leased",
];

export default function PropertiesManagementPage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link
          href="/dashboard/website"
          className="workspace-back-link"
        >
          <ArrowLeft size={17} />
          <span>Back to Website Management</span>
        </Link>

        <section className="workspace-hero">
          <div className="workspace-eyebrow">
            <House size={15} />
            WEBSITE MANAGEMENT
          </div>

          <h1>Properties Management</h1>

          <p>
            A central workspace for organising property information
            across VANTAGE X GROUP LTD. Prepare property records,
            categorise listings and establish a structured foundation
            for future property administration.
          </p>

          <div className="workspace-status">
            <span className="workspace-status-dot" />
            Management workspace created — live data connection pending
          </div>
        </section>

        <section className="workspace-notice">
          <ShieldCheck size={21} />

          <div>
            <h3>Administrative data protection</h3>
            <p>
              This workspace currently displays its management
              structure only. It does not yet retrieve, create,
              modify or publish property records in a database.
              Existing property information remains untouched.
            </p>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PROPERTY ORGANISATION
              </span>
              <h2>Property Categories</h2>
              <p>
                Organise the different types of properties managed
                by the company.
              </p>
            </div>

            <span className="workspace-count">
              03 CATEGORIES
            </span>
          </div>

          <div className="workspace-card-grid">
            {propertyCategories.map((category) => {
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
                    <ArrowUpRight size={16} />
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
                LISTING ADMINISTRATION
              </span>
              <h2>Property Listing Structure</h2>
              <p>
                The proposed information structure for future
                property records.
              </p>
            </div>
          </div>

          <div className="property-information-grid">
            {[
              "Property title and reference",
              "Property category and description",
              "Location and address",
              "Property images and media",
              "Price and currency",
              "Ownership and documentation",
              "Availability and listing status",
              "Publication and review history",
            ].map((item) => (
              <div
                className="property-information-item"
                key={item}
              >
                <span className="property-check">✓</span>
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <span className="workspace-kicker">
                PROPERTY STATUS
              </span>
              <h2>Listing Status Framework</h2>
              <p>
                Proposed status categories for future property
                administration.
              </p>
            </div>
          </div>

          <div className="property-status-list">
            {propertyStatuses.map((status) => (
              <div
                className="property-status-item"
                key={status}
              >
                <span className="workspace-pending-dot" />
                {status}
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-coming-soon">
          <div className="workspace-coming-icon">
            <Plus size={25} />
          </div>

          <div>
            <span className="workspace-kicker">
              FUTURE CAPABILITY
            </span>

            <h2>Property Records Administration</h2>

            <p>
              The next development stage will introduce authorised
              property creation, editing, image management, search,
              filtering, review controls and secure publishing.
              These capabilities will only be enabled after the
              existing property database and permissions have
              been verified.
            </p>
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

        .workspace-back-link:hover {
          color: #a77e3e;
        }

        .workspace-hero {
          background: #091725;
          color: white;
          border-radius: 19px;
          padding: 48px;
          position: relative;
          overflow: hidden;
        }

        .workspace-hero::after {
          content: "";
          position: absolute;
          width: 260px;
          height: 260px;
          border: 1px solid rgba(197, 163, 106, 0.22);
          border-radius: 50%;
          right: -90px;
          top: -100px;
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
          font-size: clamp(30px, 5vw, 47px);
          line-height: 1.15;
          margin: 22px 0 15px;
          font-family: Georgia, serif;
          font-weight: 500;
        }

        .workspace-hero p {
          max-width: 690px;
          color: #c1cbd5;
          font-size: 14px;
          line-height: 1.9;
        }

        .workspace-status {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: 19px;
          padding: 10px 13px;
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.08);
          color: #e9d7b7;
          font-size: 11px;
          font-weight: 700;
        }

        .workspace-status-dot,
        .workspace-pending-dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;
          border-radius: 50%;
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
          margin: 0 0 6px;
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
        .workspace-coming-soon h2 {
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
          letter-spacing: 1px;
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
          min-height: 220px;
        }

        .workspace-card-icon,
        .workspace-coming-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 45px;
          height: 45px;
          background: #f5efe4;
          color: #a17d43;
          border-radius: 12px;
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
          min-height: 62px;
        }

        .workspace-card-footer {
          display: flex;
          align-items: center;
          gap: 8px;
          border-top: 1px solid #eeeae3;
          padding-top: 14px;
          margin-top: 17px;
          color: #8b795d;
          font-size: 10px;
          font-weight: 700;
        }

        .workspace-card-footer svg {
          margin-left: auto;
        }

        .property-information-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          background: white;
          border: 1px solid #eae6de;
          border-radius: 14px;
          padding: 23px;
        }

        .property-information-item {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #536071;
          font-size: 12px;
          padding: 9px 0;
        }

        .property-check {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #f5efe4;
          color: #9b7a46;
          font-size: 12px;
          font-weight: 800;
        }

        .property-status-list {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .property-status-item {
          display: flex;
          align-items: center;
          gap: 9px;
          background: white;
          border: 1px solid #eae6de;
          border-radius: 30px;
          padding: 12px 17px;
          color: #586576;
          font-size: 11px;
          font-weight: 700;
        }

        .workspace-coming-soon {
          display: flex;
          align-items: flex-start;
          gap: 19px;
          background: #fff;
          border: 1px solid #e9e3d8;
          border-radius: 15px;
          padding: 26px;
          margin-top: 43px;
        }

        .workspace-coming-soon p {
          color: #6e7988;
          font-size: 12px;
          line-height: 1.9;
          max-width: 760px;
          margin: 8px 0 0;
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
          .workspace-card-grid {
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
          .property-information-grid {
            grid-template-columns: 1fr;
          }

          .workspace-section-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .workspace-coming-soon,
          .workspace-footer {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </main>
  );
      }
