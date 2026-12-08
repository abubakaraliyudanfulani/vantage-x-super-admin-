
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Save,
  Eye,
  Globe,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  Target,
  ShieldCheck,
  FileText,
  Image as ImageIcon,
  Plus,
  CheckCircle2,
} from "lucide-react";

const initialCompany = {
  name: "VANTAGE X GROUP LTD",
  division: "Estates & Co.",
  tagline: "Building Value. Creating Opportunities.",
  founder: "Abubakar Aliyu",
  location: "Kano State, Nigeria",
  email: "vantagexgroupltd@gmail.com",
  phone: "+2347084125531",
  website: "https://vantage-x-platform.vercel.app",
  overview:
    "VANTAGE X GROUP LTD is an ambitious Nigerian business organisation focused on real estate, investment, business development, corporate services and strategic partnerships. The company is committed to building sustainable value, creating opportunities and contributing to economic development.",
  mission:
    "To build value, create opportunities and deliver meaningful solutions through innovation, integrity and excellence.",
  vision:
    "To become a respected and influential business group recognised for sustainable development, strategic investment and long-term value creation.",
  values:
    "Integrity, Excellence, Innovation, Accountability, Partnership and Customer Satisfaction.",
};

export default function CompanyInformationPage() {
  const [company, setCompany] = useState(initialCompany);
  const [showPreview, setShowPreview] = useState(false);

  function updateField(
    field: keyof typeof initialCompany,
    value: string
  ) {
    setCompany((current) => ({
      ...current,
      [field]: value,
    }));
  }

  return (
    <main className="company-workspace">
      <header className="company-topbar">
        <Link href="/dashboard/website" className="back-link">
          <ArrowLeft size={17} />
          Back to Website Management
        </Link>
        <span className="workspace-label">
          VANTAGE X GROUP LTD · ADMINISTRATION
        </span>
      </header>

      <section className="company-hero">
        <div className="hero-icon">
          <Building2 size={30} />
        </div>
        <p className="eyebrow">CORPORATE WEBSITE MANAGEMENT</p>
        <h1>Company Information</h1>
        <p>
          Manage the corporate identity, official company details,
          mission, vision and public-facing business information
          of VANTAGE X GROUP LTD.
        </p>

        <div className="hero-actions">
          <button
            className="primary-action"
            onClick={() => setShowPreview(!showPreview)}
          >
            <Eye size={17} />
            {showPreview ? "Close Preview" : "Preview Information"}
          </button>
          <span className="draft-status">
            <ShieldCheck size={15} />
            Local draft · Not published
          </span>
        </div>
      </section>

      <section className="company-notice">
        <ShieldCheck size={21} />
        <div>
          <strong>Administrative protection</strong>
          <p>
            Changes made here are temporary previews. They do not
            update the public website until a verified saving and
            publishing connection is implemented.
          </p>
        </div>
      </section>

      {showPreview && (
        <section className="company-preview">
          <p className="eyebrow">PUBLIC INFORMATION PREVIEW</p>
          <h2>{company.name}</h2>
          <h3>{company.division}</h3>
          <p className="preview-tagline">{company.tagline}</p>
          <p>{company.overview}</p>
          <div className="preview-grid">
            <div>
              <strong>Our Mission</strong>
              <p>{company.mission}</p>
            </div>
            <div>
              <strong>Our Vision</strong>
              <p>{company.vision}</p>
            </div>
          </div>
        </section>
      )}
      
