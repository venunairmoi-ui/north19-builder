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
      { name: "twitter:card", content: "summary" },
    ],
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
            <div className="product-browser" aria-label="M³ product screenshot placeholder">
              <div className="browser-bar">
                <span className="browser-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>LIVE WORKSPACE</span>
              </div>
              <div
                className="screenshot-placeholder screenshot-placeholder-m3"
                style={{ backgroundImage: "url(/m3_live.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
              ></div>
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
            <div className="product-browser" aria-label="RecruitLite AI product screenshot placeholder">
              <div className="browser-bar">
                <span className="browser-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>LIVE WORKSPACE</span>
              </div>
              <div
                className="screenshot-placeholder screenshot-placeholder-recruit"
                style={{ backgroundImage: "url(/rec_live.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
              ></div>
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
