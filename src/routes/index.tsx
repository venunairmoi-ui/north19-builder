import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, FileText, PackageCheck, ReceiptText, Users, Workflow } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "North19 — Software you own, not software you rent." },
    { name: "description", content: "North19 builds on-premise business applications for SMEs who don't want a SaaS subscription — or a cloud vendor holding their data." },
    { property: "og:title", content: "North19 — Software you own, not software you rent." },
    { property: "og:description", content: "North19 builds on-premise business applications for SMEs who don't want a SaaS subscription — or a cloud vendor holding their data." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: HomePage,
});

function HomePage() {
  return <>
    <section className="home-hero page-container">
      <div className="eyebrow"><span className="eyebrow-rule" /> NORTH19 / ON-PREMISE SOFTWARE</div>
      <h1>Software you own,<br /><em>not software you rent.</em></h1>
      <p>North19 builds on-premise business applications for SMEs who don't want a SaaS subscription — or a cloud vendor holding their data.</p>
      <div className="hero-baseline"><span>01 / 02</span><span className="line" /><span>THE PRODUCTS</span></div>
    </section>
    <section className="products-band"><div className="page-container products-grid">
      <Link to="/m3" className="product-tile product-tile-m3">
        <div className="tile-top"><span className="tile-label">01 / INVOICE MATCHING</span><ArrowUpRight size={23} strokeWidth={1.5} /></div>
        <div className="product-graphic invoice-graphic" aria-hidden="true"><div className="graphic-rail"><span /><span /><span /></div><div className="graphic-stack"><div><FileText size={25} /><span>INVOICE</span></div><div><ReceiptText size={25} /><span>PO</span></div><div><PackageCheck size={25} /><span>RECEIPT</span></div></div><div className="graphic-check">✓</div></div>
        <div className="tile-copy"><h2>North19 <strong>M³</strong></h2><p>Match every invoice to its PO and goods receipt automatically, on your own server.</p><span className="tile-action">Explore M³ <ArrowUpRight size={18} /></span></div>
      </Link>
      <Link to="/recruitlite" className="product-tile product-tile-recruit">
        <div className="tile-top"><span className="tile-label">02 / HIRING</span><ArrowUpRight size={23} strokeWidth={1.5} /></div>
        <div className="product-graphic recruit-graphic" aria-hidden="true"><div className="recruit-steps"><span>01</span><span>02</span><span>03</span><span>04</span></div><div className="recruit-flow"><Users size={32} strokeWidth={1.4} /><span className="flow-line" /><Workflow size={30} strokeWidth={1.4} /></div><div className="recruit-bottom"><span /><span /><span /></div></div>
        <div className="tile-copy"><h2>North19 <strong>RecruitLite</strong></h2><p>Run your full hire pipeline without putting candidate data in someone else's cloud.</p><span className="tile-action">Explore RecruitLite <ArrowUpRight size={18} /></span></div>
      </Link>
    </div></section>
    <section className="trust-band"><div className="page-container trust-inner"><span className="trust-symbol" aria-hidden="true">N/</span><p>Both products run on infrastructure you control. Nothing leaves your network by default, and nothing has to.</p></div></section>
  </>;
}
