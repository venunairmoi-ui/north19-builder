import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProductLandingProps = {
  product: "m3" | "recruitlite";
};

const content = {
  m3: {
    label: "M³ / INVOICE MATCHING",
    title: "Three-way matching that doesn't need the cloud.",
    intro:
      "Match every invoice against its PO and goods receipt automatically — on your own server, with the ERP you already use.",
    outcomes: [
      "Catch fraud and duplicate billing before you pay, not after.",
      "Close the books faster with six exportable reports instead of a spreadsheet reconciliation.",
      "Keep vendor bank details and GSTINs inside your own network — no SaaS subscription required to own the software.",
    ],
    stats: [
      "5 ERP & accounting connectors",
      "11 independently-toggled match criteria",
      "4 interchangeable AI providers",
      "6 exportable reports",
      "30-day full-feature trial",
      "0 phone-home required to run it",
    ],
    steps: [
      "Invoice comes in — paste it, upload it, or point M³ at a Gmail label and it reads invoices unattended.",
      "M³ checks it against the PO and goods receipt, across 11 criteria you control.",
      'Clean matches move straight through; anything exceptional lands in a human review queue with the specific reason, never a vague "mismatch."',
      "Approved invoices write back to your ERP — fully automatic for Zoho Books, match-and-confirm for Tally, Odoo, and Generic REST.",
    ],
    callout:
      "Run the AI extraction on a local model — Ollama, LM Studio, or vLLM — and invoice data never leaves your network. For an SME wary of sending vendor bank details to a third-party cloud, that's the deciding factor. Prefer a hosted provider instead? Gemini, GPT, and Claude are all there too — the choice is yours, switchable anytime from Settings.",
    trial: "/m3/trial" as const,
    features: "/m3/features" as const,
    security: "/m3/security" as const,
  },
  recruitlite: {
    label: "RECRUITLITE AI / RECRUITMENT",
    title: "An ATS that keeps candidate data on your own servers.",
    intro:
      "Run the full hire pipeline — sourcing to offer — without putting resumes and compensation data in someone else's cloud.",
    outcomes: [
      "Screen and match candidates faster with AI-assisted parsing and semantic matching.",
      "Keep candidate PII inside your own network — a stronger DPDP Act position than any cloud ATS can offer.",
      "Field-level access control keeps compensation data visible only to the roles you choose — not everyone with a login sees everyone's salary.",
    ],
    steps: [
      "Source and receive applications through your own public careers page.",
      "AI-assisted screening reads resumes and semantically matches candidates to open roles.",
      "Move candidates through the pipeline — interview scheduling, offers, compensation — in one place.",
      "Report on what's working with dedicated pipeline and hiring analytics.",
    ],
    trial: "/recruitlite/trial" as const,
    features: "/recruitlite/features" as const,
    security: "/recruitlite/security" as const,
  },
};

export function ProductLanding({ product }: ProductLandingProps) {
  const page = content[product];
  return (
    <>
      <section className="product-hero page-container">
        <div className="eyebrow">
          <span className="eyebrow-rule" /> {page.label}
        </div>
        <h1>{page.title}</h1>
        <p className="product-lede">{page.intro}</p>
        <div className="product-hero-actions">
          <Button variant="site" asChild>
            <Link to={page.trial}>
              Request a demo <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Link to={page.features} className="product-inline-link">
            See all features <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to={page.security} className="product-inline-link">
            Security <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="section-baseline">
          <span>01 / 03</span>
          <span>THE OUTCOMES</span>
        </div>
      </section>
      <section className="outcomes-band">
        <div className="page-container outcomes-grid">
          {page.outcomes.map((outcome, i) => (
            <div className="outcome" key={outcome}>
              <span className="item-number">0{i + 1}</span>
              <p>{outcome}</p>
            </div>
          ))}
        </div>
      </section>
      {product === "m3" && (
        <section className="stat-band">
          <div className="page-container stat-grid">
            {content.m3.stats.map((stat, i) => (
              <div className="stat-item" key={stat}>
                <span className="item-number">0{i + 1}</span>
                <p>{stat}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="process-band">
        <div className="page-container process-layout">
          <div className="process-heading">
            <div className="eyebrow">
              <span className="eyebrow-rule" /> 02 / 03
            </div>
            <h2>How it works</h2>
          </div>
          <ol className="process-list">
            {page.steps.map((step, i) => (
              <li key={step}>
                <span className="step-number">0{i + 1}</span>
                <p>{step}</p>
                <ArrowUpRight size={19} strokeWidth={1.5} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>
      {product === "m3" && (
        <section className="local-ai-band">
          <div className="page-container local-ai-inner">
            <span className="eyebrow">
              <span className="eyebrow-rule" /> LOCAL AI
            </span>
            <p>{content.m3.callout}</p>
          </div>
        </section>
      )}
      <section className="product-end">
        <div className="page-container product-end-inner">
          <div className="eyebrow">
            <span className="eyebrow-rule" /> 03 / 03
          </div>
          <div className="product-end-links">
            <Button variant="site" asChild>
              <Link to={page.trial}>
                Request a demo <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Link to={page.features} className="product-inline-link">
              See all features <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to={page.security} className="product-inline-link">
              Security <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
