
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Plus,
  ShieldCheck,
  Layers3,
  Globe2,
  Clock3,
} from "lucide-react";

const services = [
  {
    name: "Real Estate Development",
    description:
      "Property development, real estate opportunities and sustainable property solutions.",
    category: "Real Estate",
  },
  {
    name: "Investment Opportunities",
    description:
      "Structured investment opportunities and long-term value creation initiatives.",
    category: "Investment",
  },
  {
    name: "Business Development",
    description:
      "Business growth support, strategic planning and development initiatives.",
    category: "Business",
  },
  {
    name: "Corporate Services",
    description:
      "Professional corporate solutions, business support and organisational services.",
    category: "Corporate",
  },
  {
    name: "Strategic Partnerships",
    description:
      "Collaboration opportunities with businesses, investors and institutions.",
    category: "Partnerships",
  },
];

export default function ServicesManagementPage() {
  return (
    <main className="services-page">
      <header className="topbar">
        <Link href="/dashboard/website" className="back-link">
          <ArrowLeft size={17} />
          Back to Website Management
        </Link>
        <span>VANTAGE X GROUP LTD · SERVICES ADMINISTRATION</span>
      </header>

      <section className="hero">
        <div className="hero-icon">
          <BriefcaseBusiness size={32} />
        </div>
        <p className="eyebrow">CORPORATE SERVICES</p>
        <h1>Services Management</h1>
        <p>
          Organise and oversee the professional services,
          business offerings and solutions presented by
          VANTAGE X GROUP LTD — Estates &amp; Co.
        </p>
      </section>

      <section className="notice">
        <ShieldCheck size={22} />
        <div>
          <strong>Protected Administrative Workspace</strong>
          <p>
            These are preliminary service records for planning
            purposes. They are not yet connected to the public
            website or a persistent database.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SERVICE DIRECTORY</p>
            <h2>Corporate Service Catalogue</h2>
            <p>Initial service categories for the company.</p>
          </div>
          <span>{services.length} preliminary services</span>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.name}>
              <div className="service-icon">
                <Layers3 size={23} />
              </div>
              <span className="category">{service.category}</span>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <div className="service-status">
                <span />
                Planning record · Not published
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="future-panel">
        <Globe2 size={24} />
        <div>
          <h3>Future Management Capabilities</h3>
          <p>
            Service creation, editing, categorisation,
            image uploads, publishing approval and website
            synchronisation will be introduced after secure
            database integration.
          </p>
        </div>
        <div className="pending">
          <Clock3 size={15} />
          Integration pending
        </div>
      </section>

      <footer>
        <span>VANTAGE X GROUP LTD</span>
        <span>BUILDING VALUE. CREATING OPPORTUNITIES.</span>
      </footer>

      <style jsx>{`
        .services-page {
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
          max-width: 700px;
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

        .service-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .service-card {
          min-width: 0;
          padding: 25px;
          border: 1px solid #e9e4da;
          border-radius: 15px;
          background: white;
        }

        .service-icon {
          width: 45px;
          height: 45px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #f5efe3;
          color: #a3834e;
        }

        .category {
          display: inline-block;
          margin-top: 20px;
          color: #a3834e;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .service-card h3 {
          margin: 9px 0;
          font-size: 16px;
        }

        .service-card > p {
          min-height: 65px;
          color: #75808d;
          font-size: 12px;
          line-height: 1.8;
        }

        .service-status {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          padding-top: 15px;
          border-top: 1px solid #f0ede7;
          color: #92764c;
          font-size: 10px;
          font-weight: 700;
        }

        .service-status span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #c5a36a;
        }

        .future-panel {
          max-width: 1250px;
          margin: 35px auto;
          padding: 24px;
          display: flex;
          align-items: flex-start;
          gap: 17px;
          border: 1px solid #e8e4da;
          border-radius: 15px;
          background: white;
          color: #a3834e;
        }

        .future-panel h3 {
          margin: 0 0 8px;
          color: #091725;
          font-size: 14px;
        }

        .future-panel p {
          margin: 0;
          color: #75808d;
          font-size: 12px;
          line-height: 1.8;
        }

        .pending {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-left: auto;
          color: #92764c;
          font-size: 10px;
          white-space: nowrap;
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
          .service-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .services-page {
            padding: 19px 14px;
          }

          .hero {
            padding: 28px 22px;
          }

          .service-grid {
            grid-template-columns: 1fr;
          }

          .future-panel {
            flex-direction: column;
          }

          .pending {
            margin-left: 0;
          }

          footer {
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
}
