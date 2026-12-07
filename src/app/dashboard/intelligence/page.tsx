import Link from "next/link";
import {
  ArrowLeft,
  BrainCircuit,
  Sparkles,
  BarChart3,
  Users,
  BriefcaseBusiness,
  Handshake,
  Globe2,
  Search,
  FileText,
  ShieldCheck,
  LockKeyhole,
  Lightbulb,
  MessageSquareText,
  Activity,
  Workflow,
} from "lucide-react";

const intelligenceAreas = [
  {
    title: "Executive AI Assistant",
    description:
      "A central AI assistant designed to help authorised executives understand operations and organise administrative work.",
    icon: BrainCircuit,
  },
  {
    title: "Business Performance Analysis",
    description:
      "Analyse verified business indicators and identify trends, opportunities and areas requiring attention.",
    icon: BarChart3,
  },
  {
    title: "Investor Intelligence",
    description:
      "Generate authorised summaries of investor applications, investment activities and project engagement.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Client Intelligence",
    description:
      "Help administrators understand client enquiries, service patterns and customer engagement.",
    icon: Users,
  },
  {
    title: "Partnership Intelligence",
    description:
      "Review partnership activity, proposal information and collaboration performance.",
    icon: Handshake,
  },
  {
    title: "Community Intelligence",
    description:
      "Analyse authorised community engagement indicators and identify emerging moderation concerns.",
    icon: MessageSquareText,
  },
  {
    title: "Website Intelligence",
    description:
      "Interpret verified website performance information, visitor trends and content engagement.",
    icon: Globe2,
  },
  {
    title: "Intelligent Document Analysis",
    description:
      "Assist with summarising authorised reports, proposals and company documents.",
    icon: FileText,
  },
  {
    title: "Smart Search",
    description:
      "Provide a future natural-language search experience across approved organisational information.",
    icon: Search,
  },
  {
    title: "Risk & Anomaly Detection",
    description:
      "Identify unusual patterns in available operational data for authorised human review.",
    icon: Activity,
  },
  {
    title: "Strategic Recommendations",
    description:
      "Support management decisions with evidence-based observations and clearly explained limitations.",
    icon: Lightbulb,
  },
  {
    title: "Workflow Intelligence",
    description:
      "Help administrators understand operational bottlenecks and opportunities to improve workflows.",
    icon: Workflow,
  },
];

const principles = [
  "AI must use only verified information from authorised sources.",
  "Private user information must not be exposed to unauthorised administrators.",
  "AI-generated conclusions must be distinguishable from verified facts.",
  "Important business decisions remain under human control.",
  "Sensitive actions require explicit approval from an authorised administrator.",
  "AI access and important operations should be recorded for accountability.",
];

export default function IntelligencePage() {
  return (
    <main className="workspace-page">
      <div className="workspace-container">
        <Link href="/dashboard" className="workspace-back">
          <ArrowLeft size={17} />
          Back to Executive Dashboard
        </Link>

        <section className="workspace-hero">
          <div className="workspace-hero-icon">
            <BrainCircuit size={27} />
          </div>

          <p className="workspace-eyebrow">
            CENTRAL ADMINISTRATION / ARTIFICIAL INTELLIGENCE
          </p>

          <h1>VANTAGE INTELLIGENCE AI</h1>

          <p className="workspace-description">
            An intelligent administrative and business analysis environment
            designed to support executive decisions, organisational
            intelligence, operational efficiency and strategic development
            across VANTAGE X GROUP LTD.
          </p>

          <div className="workspace-meta">
            <span>
              <Sparkles size={15} />
              AI-powered vision
            </span>
            <span>
              <ShieldCheck size={15} />
              Human-controlled operations
            </span>
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">INTELLIGENCE CAPABILITIES</p>
              <h2>AI operational departments</h2>
              <p>
                The planned intelligence capabilities supporting the
                organisation and its connected platforms.
              </p>
            </div>
          </div>

          <div className="workspace-grid">
            {intelligenceAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article className="workspace-card" key={area.title}>
                  <div className="workspace-card-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  <div className="workspace-card-footer">
                    <span>Planned capability</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="workspace-section">
          <div className="workspace-section-heading">
            <div>
              <p className="workspace-eyebrow">AI GOVERNANCE</p>
              <h2>Responsible intelligence framework</h2>
              <p>
                Intelligence must strengthen management without compromising
                privacy, security, accuracy or human accountability.
              </p>
            </div>
          </div>

          <div className="workspace-policy">
            {principles.map((principle, index) => (
              <div className="workspace-policy-item" key={principle}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{principle}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="workspace-notice">
          <div className="workspace-notice-icon">
            <LockKeyhole size={22} />
          </div>

          <div>
            <h3>AI integration status</h3>
            <p>
              This page currently establishes the AI department structure
              and its intended capabilities. No AI assistant, live data
              analysis, document processing or automated decision-making is
              activated here. Future implementation will require a secure
              server-side AI connection, verified data permissions, usage
              controls and human approval procedures.
            </p>
          </div>
        </section>

        <div className="workspace-bottom">
          <span>VANTAGE X GROUP LTD — Estates & Co.</span>
          <span>Building Value. Creating Opportunities.</span>
        </div>
      </div>
    </main>
  );
}
