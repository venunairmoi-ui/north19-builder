import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type FeatureSection = { title: string; paragraphs: string[]; intro?: string; table?: boolean; note?: string };

const m3Sections: FeatureSection[] = [
  {
    title: "3-way matching",
    paragraphs: [
      "Every invoice is checked against its purchase order and goods receipt across 11 criteria you switch on or off independently — vendor name, PO number, GSTIN, per-line description, quantity-vs-received, rate, unit of measure, per-line GST rate, footer total, tax arithmetic. Duplicate-bill detection is the one check that's never optional.",
      "Five separate numeric tolerances decide how close is close enough — quantity variance %, rate variance %, GST-rate tolerance, a rupee tolerance on the footer total, and a re-bill similarity tolerance. Want bit-perfect matching, or want to auto-clear small rounding differences? Both are one settings screen away, not a support ticket.",
      'When something doesn\'t match, you get the specific reason — "Rate Mismatch," never a generic "Footer Total Mismatch." An invoice with no real purchase order is always routed to a human; it\'s never waved through against a fabricated stand-in.',
    ],
    note: "Currency display adapts to GSTIN presence (₹ vs $) — built for GST-registered vendors, not a multi-currency ledger.",
  },
  {
    title: "AI-powered invoice reading",
    paragraphs: [
      "Every invoice — a scanned PDF, a phone photo, a pasted email — is read automatically: header fields, GSTIN, HSN codes, CGST/SGST, every line item, no per-vendor template to configure.",
      "Pick the engine from a Settings page, not a code change: Google Gemini, OpenAI GPT, Anthropic Claude, or any OpenAI-compatible endpoint — including a model you run yourself (Ollama, LM Studio, vLLM), so invoice data never has to leave your network. Switch providers anytime; nothing in the data model locks you to one AI vendor.",
      "Three ways in: paste raw text from an email, upload a file, or point M³ at a watched Gmail label for fully unattended processing. Every extraction lands on a review screen before it's saved — an odd AI read is always catchable before it's final.",
    ],
  },
  {
    title: "Works with the ERP you already run",
    intro: "One connector active at a time, swapped from Settings, no migration.",
    table: true,
    paragraphs: [
      "No ERP yet, or one that's not listed? The Generic REST connector maps your own API's fields; Excel/CSV import needs no ERP at all.",
    ],
    note: 'Zoho Books is the only connector that writes a bill back automatically today — Tally and Generic REST are "match against," not fully round-tripped.',
  },
  {
    title: "A vendor portal that handles the paperwork",
    paragraphs: [
      "Vendors get their own login, completely separate from your staff accounts — their own invoices, their own open POs, nothing else. Upload a GST certificate, PAN card, or cancelled cheque, and the same AI engine that reads invoices pre-fills the bank account, IFSC, PAN, and GSTIN — nothing is trusted until an admin verifies it against the document itself. Once approved, a vendor can't quietly retype a verified bank account; only an admin can reopen and change it, closing the single biggest vendor-impersonation risk in AP.",
    ],
  },
  {
    title: "Reports that close the books",
    paragraphs: [
      "Six reports, every one exportable to Excel and PDF: Accounts Payable Aging (7 overdue bands), Vendor Spend & Concentration, Duplicate & Fraud Risk, Exception Reason Breakdown, Processing Efficiency, and an admin-only Audit Trail.",
    ],
  },
  {
    title: "Sign in your way",
    paragraphs: [
      "Google and Microsoft sign-in, each independently switchable, additive to local login — never a forced migration. A brand-new SSO login is auto-provisioned at Viewer, the lowest privilege, never silently granted admin.",
    ],
  },
];

const recruitSections: FeatureSection[] = [
  {
    title: "The full hire pipeline",
    paragraphs: [
      "Candidates, positions, applications, interviews, offers, and compensation — manage the whole hire from first application to signed offer in one place.",
    ],
  },
  {
    title: "AI-assisted recruiting",
    paragraphs: [
      "Dedicated AI modules power the recruiting-specific work: semantic candidate-to-job matching, and automated resume parsing that pulls structured data out of whatever format a resume arrives in. Choose a local AI provider instead of a cloud one — a user-visible setting, not a hidden default — and that processing never has to leave your network.",
    ],
  },
  {
    title: "Built for how you actually hire",
    paragraphs: [
      "A public-facing careers page and offer flow, not just an internal admin tool — candidates apply and receive offers through pages you control. Interview scheduling, bulk import of candidates and positions, and posting straight to external job boards are all built in.",
    ],
  },
  {
    title: "Admin & governance",
    paragraphs: [
      "Role-based access and field-level access control — restrict who sees compensation data, for example — your choice of local or cloud AI provider, and a dedicated reporting module for pipeline and hiring analytics.",
    ],
  },
];

const connectors = [
  ["Odoo", "Yes", "Yes", "—"],
  ["Zoho Books", "Yes", "Yes", "Yes, automatic"],
  ["Tally", "Yes", "Yes", "Read-only by design"],
  ["Generic REST API", "Yes, custom mapping", "—", "—"],
  ["Excel / CSV Import", "Yes", "Yes, instant, local", "—"],
];

export function FeaturesPage({ product }: { product: "m3" | "recruitlite" }) {
  const sections = product === "m3" ? m3Sections : recruitSections;
  return (
    <>
      <section className="feature-hero page-container">
        <div className="eyebrow">
          <span className="eyebrow-rule" /> {product === "m3" ? "M³" : "RECRUITLITE AI"} / FEATURES
        </div>
        <h1>{product === "m3" ? "M³ — Features" : "RecruitLite AI — Features"}</h1>
        <div className="section-baseline">
          <span>01 / {String(sections.length).padStart(2, "0")}</span>
          <span>FEATURES</span>
        </div>
      </section>
      <div className="feature-sections">
        {sections.map((section, index) => (
          <section className="feature-section" key={section.title}>
            <div className="page-container feature-layout">
              <div className="feature-heading">
                <span className="item-number">
                  {String(index + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}
                </span>
                <h2>{section.title}</h2>
              </div>
              <div className="feature-content">
                {section.intro && <p>{section.intro}</p>}
                {section.table && (
                  <div className="connector-table-wrap">
                    <table className="connector-table">
                      <thead>
                        <tr>
                          <th scope="col">Connector</th>
                          <th scope="col">Fetch PO</th>
                          <th scope="col">List every PO</th>
                          <th scope="col">Write bill back</th>
                        </tr>
                      </thead>
                      <tbody>
                        {connectors.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, i) =>
                              i === 0 ? (
                                <th scope="row" key={i}>
                                  {cell}
                                </th>
                              ) : (
                                <td key={i}>{cell}</td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {section.note && (
                  <aside className="security-note feature-note">
                    <span>NOTE</span>
                    <p>{section.note}</p>
                  </aside>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
      <div className="feature-footer page-container">
        <Button variant="site" asChild>
          <Link to={product === "m3" ? "/m3/trial" : "/recruitlite/trial"}>
            Request the trial <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </>
  );
}
