import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark } from "./BrandMark";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const product =
    pathname === "/m3" || pathname.startsWith("/m3/")
      ? "m3"
      : pathname === "/recruitlite" || pathname.startsWith("/recruitlite/")
        ? "recruitlite"
        : null;
  const name = product === "m3" ? "M³" : "RecruitLite AI";
  const links =
    product === "m3"
      ? {
          home: "/m3" as const,
          features: "/m3/features" as const,
          security: "/m3/security" as const,
          pricing: "/m3/pricing" as const,
          faq: "/m3/faq" as const,
          trial: "/m3/trial" as const,
        }
      : product === "recruitlite"
        ? {
            home: "/recruitlite" as const,
            features: "/recruitlite/features" as const,
            security: "/recruitlite/security" as const,
            pricing: "/recruitlite/pricing" as const,
            faq: "/recruitlite/faq" as const,
            trial: "/recruitlite/trial" as const,
          }
        : null;

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand-link" aria-label="North19 home">
            <BrandMark />
          </Link>
          {links ? (
            <>
              <span className="header-divider" aria-hidden="true" />
              <Link to={links.home} className="header-product">
                {name}
              </Link>
              <nav className="header-nav" aria-label={`${name} navigation`}>
                <Link to={links.features} activeProps={{ className: "active" }}>
                  Features
                </Link>
                <Link to={links.security} activeProps={{ className: "active" }}>
                  Security
                </Link>
                <Link to={links.pricing} activeProps={{ className: "active" }}>
                  Pricing
                </Link>
                <Link to={links.faq} activeProps={{ className: "active" }}>
                  FAQ
                </Link>
              </nav>
              <Button variant="site" asChild>
                <Link to={links.trial}>
                  Request a demo <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </>
          ) : (
            <nav className="header-nav" aria-label="North19 navigation">
              <Link to="/about" activeProps={{ className: "active" }}>
                About
              </Link>
              <Link to="/contact" activeProps={{ className: "active" }}>
                Contact
              </Link>
            </nav>
          )}
        </div>
        {links ? (
          <nav className="mobile-product-nav" aria-label={`${name} navigation`}>
            <Link to={links.home}>{name}</Link>
            <Link to={links.features}>Features</Link>
            <Link to={links.security}>Security</Link>
            <Link to={links.pricing}>Pricing</Link>
            <Link to={links.faq}>FAQ</Link>
          </nav>
        ) : (
          <nav className="mobile-product-nav" aria-label="North19 navigation">
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        )}
      </header>
      <main id="main-content">{children}</main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-identity">
              <BrandMark />
              <p>Software you own, not software you rent.</p>
            </div>
            <div className="footer-links">
              <div>
                <span className="footer-heading">Products</span>
                <Link to="/m3">M³</Link>
                <Link to="/recruitlite">RecruitLite AI</Link>
              </div>
              <div>
                <span className="footer-heading">North19</span>
                <Link to="/about">About</Link>
                <Link to="/privacy">Privacy</Link>
                <Link to="/terms">Terms</Link>
                <Link to="/contact">Contact</Link>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-entity">North19 Technologies</span>
            <span aria-hidden="true" className="footer-bottom-sep">
              ·
            </span>
            <span>Mumbai, India</span>
            <span aria-hidden="true" className="footer-bottom-sep">
              ·
            </span>
            <a href="mailto:info@north19tech.com">info@north19tech.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
