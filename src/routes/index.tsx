import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/site/BrandMark";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "North19 — Software you own, not software you rent." },
      {
        name: "description",
        content:
          "North19 builds on-premise business applications for SMEs who don't want a SaaS subscription — or a cloud vendor holding their data.",
      },
      { property: "og:title", content: "North19 — Software you own, not software you rent." },
      {
        property: "og:description",
        content:
          "North19 builds on-premise business applications for SMEs who don't want a SaaS subscription — or a cloud vendor holding their data.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://north19tech.com/" },
      { property: "og:image", content: "https://north19tech.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://north19tech.com/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <section className="home-hero-shell page-container">
        <div className="home-hero">
          <div className="home-hero-grid" aria-hidden="true" />
          <div className="home-hero-content">
            <div className="home-brand-row">
              <BrandMark compact />
            </div>
            <div className="home-eyebrow">
              <span /> NORTH19 / ON-PREMISE SOFTWARE
            </div>
            <h1>
              Software you own,
              <br />
              <em>not software you rent.</em>
            </h1>
            <p>
              North19 builds on-premise business applications for SMEs who don't want a SaaS subscription — or a cloud
              vendor holding their data.
            </p>
          </div>
        </div>
      </section>
      <section className="products-band">
        <div className="page-container products-heading">
          <h2>Two products, your infrastructure</h2>
          <span>01 / 02</span>
        </div>
        <div className="page-container products-grid">
          <Link to="/m3" className="product-tile product-tile-m3">
            <div className="product-browser" aria-label="M³ product screenshot">
              <div className="browser-bar">
                <span className="browser-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>LIVE WORKSPACE</span>
              </div>
              <div className="screenshot-placeholder screenshot-placeholder-m3">
                <img
                  src="/m3_live.jpg"
                  alt="M³ three-way invoice matching dashboard showing invoices matched against purchase orders and goods receipts"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
                />
              </div>
            </div>
            <div className="tile-copy">
              <span className="product-tag">INVOICE MATCHING</span>
              <h3>M³</h3>
              <p>Match every invoice to its PO and goods receipt automatically, on your own server.</p>
              <span className="tile-action">
                Explore <ArrowRight size={18} aria-hidden="true" />
              </span>
            </div>
          </Link>
          <Link to="/recruitlite" className="product-tile product-tile-recruit">
            <div className="product-browser" aria-label="RecruitLite AI product screenshot">
              <div className="browser-bar">
                <span className="browser-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>LIVE WORKSPACE</span>
              </div>
              <div className="screenshot-placeholder screenshot-placeholder-recruit">
                <img
                  src="/rec_live.jpg"
                  alt="RecruitLite AI recruiting dashboard showing candidates, open positions, and the hiring pipeline"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
                />
              </div>
            </div>
            <div className="tile-copy">
              <span className="product-tag">HIRING</span>
              <h3>RecruitLite AI</h3>
              <p>Run your full hire pipeline without putting candidate data in someone else's cloud.</p>
              <span className="tile-action">
                Explore <ArrowRight size={18} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </section>
      <section className="trust-band">
        <div className="page-container trust-inner">
          <p>
            Both products run on infrastructure you control. Nothing leaves your network by default, and nothing has to.
          </p>
          <div className="trust-facts" aria-label="Product facts">
            <span>
              <i />
              On your server
            </span>
            <span>
              <i />
              No subscription
            </span>
            <span>
              <i />
              No phone-home
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
