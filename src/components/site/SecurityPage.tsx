import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const content = {
  m3: {
    label: "M³ / SECURITY",
    title: "Your invoices never leave your network.",
    intro: "M³ runs on your own server or laptop. There's no cloud version to opt out of — this is the only version.",
    body: [
      "Most invoice-matching tools are SaaS: your vendor data, bank details, and GST numbers sit on someone else's servers, reachable from the internet by design. M³ is built the other way around — it installs on infrastructure you already control, behind your existing firewall, and it stays there.",
      "Point it at a local AI model — Ollama, LM Studio, or vLLM — and invoice data never leaves your network at all, not even for the AI reading step. For a finance team that isn't allowed to send vendor bank details to a third-party cloud, that's the deciding factor, not a nice-to-have. Teams without that restriction can just as easily use a hosted provider — Gemini, GPT, or Claude — it's a Settings-page toggle, not a one-way decision.",
    ],
    specificsTitle: "The specifics your IT team will ask for",
    specifics: [
      "Field-level encryption at rest for every sensitive value — vendor bank account numbers, IFSC, GSTIN, PAN.",
      "Role-based access — Viewer, Approver, Admin — enforced on every route on the server, not just hidden in the interface.",
      "A full audit log — every login attempt, every setting change, every invoice action, permanently recorded.",
      "Brute-force lockout (5 wrong passwords locks the account for 15 minutes), CSRF protection site-wide, rate limiting on sensitive endpoints.",
      "Hardened report exports — every value is escaped before rendering, closing a class of injection risk other invoice tools leave open.",
      "A Duplicate & Fraud Risk Report rolling every fraud signal into one view: duplicate invoice numbers, same-PO re-billing, vendor bank-account mismatches, over-billing.",
    ],
    closing:
      "Security here starts with where the data lives: on your own infrastructure, backed by the mechanisms above. No SOC2 badge, no zero-trust claim, no certification we don't actually hold.",
    caveat:
      "Our e-invoice (IRN) check confirms the reference number is present and correctly formatted — it's a free, instant format check, not a live lookup against the government portal. It catches a missing or fabricated e-invoice reference; it isn't a substitute for IRP verification.",
    trial: "/m3/trial" as const,
  },
  recruitlite: {
    label: "RECRUITLITE AI / SECURITY",
    title: "Candidate data stays on your infrastructure.",
    intro:
      "Resumes, compensation details, interview notes — recruitment data is some of the most sensitive data a company holds. RecruitLite keeps it on servers you control, not a shared cloud tenant.",
    body: [
      "Most ATS products are SaaS — candidate PII sits on a vendor's servers, subject to that vendor's breach history and uptime. Under India's DPDP Act, that's a harder data-protection conversation than it needs to be. RecruitLite runs on your own server; there's no cloud tenant to secure, because there isn't one.",
      "Choose a local AI provider for resume parsing and candidate matching, and that data never has to leave your network for the AI step either. A hosted provider is just as available if your team prefers it; it's a visible setting either way, never a hidden default.",
    ],
    specificsTitle: "What's in place",
    specifics: [
      "Role-based access control, enforced server-side.",
      "Field-level access control on sensitive fields — restrict who can see compensation data, for example.",
      "No telemetry, no phone-home — the application doesn't report usage data back to us.",
      "Local-vs-cloud AI provider is a setting you control, visible in the product, not a hidden default.",
    ],
    closing:
      "Security here starts with where the data lives: on your own infrastructure, not a shared tenant. No SOC2 badge, no zero-trust claim, no certification we don't actually hold — what's listed above is what's actually in place, and that's the whole pitch.",
    trial: "/recruitlite/trial" as const,
  },
};

export function SecurityPage({ product }: { product: "m3" | "recruitlite" }) {
  const page = content[product];
  return (
    <>
      <section className="security-hero page-container">
        <div className="eyebrow">
          <span className="eyebrow-rule" /> {page.label}
        </div>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
        <div className="section-baseline">
          <span>01 / 03</span>
          <span>THE APPROACH</span>
        </div>
      </section>
      <section className="security-body-band">
        <div className="page-container security-body-layout">
          <div className="security-side-mark" aria-hidden="true">
            {product === "m3" ? "M³" : "RL"}
          </div>
          <div className="security-prose">
            {page.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="security-specifics page-container">
        <div className="eyebrow">
          <span className="eyebrow-rule" /> 02 / 03
        </div>
        <h2>{page.specificsTitle}</h2>
        <ol className="specifics-list">
          {page.specifics.map((point, i) => (
            <li key={point}>
              <span className="item-number">{String(i + 1).padStart(2, "0")}</span>
              <p>{point}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="security-close">
        <div className="page-container security-close-inner">
          <div className="eyebrow">
            <span className="eyebrow-rule" /> 03 / 03
          </div>
          <p className="security-closing-line">{page.closing}</p>
          {product === "m3" && (
            <aside className="security-note">
              <span>NOTE / E-INVOICE CHECK</span>
              <p>{content.m3.caveat}</p>
            </aside>
          )}
          <Button variant="site" asChild>
            <Link to={page.trial}>
              Request the trial <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
