import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PricingPage({ product }: { product: "m3" | "recruitlite" }) {
  const isM3 = product === "m3";
  return (
    <>
      <section className="pricing-hero page-container">
        <div className="eyebrow">
          <span className="eyebrow-rule" /> {isM3 ? "M³" : "RECRUITLITE AI"} / PRICING
        </div>
        <div className="pricing-index" aria-hidden="true">
          {isM3 ? "M³" : "RL"}
        </div>
        <h1>
          {isM3 ? "Three tiers. No published numbers. No surprises." : "Seat-based licensing. No published numbers."}
        </h1>
        <p>
          {isM3
            ? "Pricing is a conversation, not a page — every SME's invoice volume and seat count is different. Try the full product first; talk pricing after."
            : "Priced by active users, not features held hostage behind a tier. Try the full product first; talk pricing after."}
        </p>
        <div className="section-baseline">
          <span>01 / 02</span>
          <span>{isM3 ? "LICENSING OPTIONS" : "ACTIVE USERS"}</span>
        </div>
      </section>
      {isM3 ? (
        <>
          <section className="pricing-tiers-band">
            <div className="page-container pricing-tiers">
              {[
                { name: "SME", body: "for a single finance team on one install. 3-seat minimum." },
                {
                  name: "Professional",
                  body: "for a growing AP team with higher invoice volume and more ERP connectors in play.",
                },
                {
                  name: "OEM / Reseller",
                  body: "for partners who want to bundle or resell M³ under their own offering.",
                },
              ].map((tier, i) => (
                <article className="pricing-tier" key={tier.name}>
                  <span className="item-number">0{i + 1} / 03</span>
                  <h2>{tier.name}</h2>
                  <p>{tier.body}</p>
                  <Button variant="outline" asChild>
                    <Link to="/contact">
                      Contact us <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </Button>
                </article>
              ))}
            </div>
          </section>
          <section className="pricing-details page-container">
            <div className="eyebrow">
              <span className="eyebrow-rule" /> 02 / 02
            </div>
            <p>
              3-seat minimum, any mix of Admin/Approver/Viewer. Vendor-portal accounts never count against your seat
              total. A 10-day grace period if you go over your seat count — nothing breaks the moment the trial's
              unlimited seats convert to a smaller paid tier; you get a visible countdown to reconcile. Offline, signed
              license files — no phone-home, by design.
            </p>
          </section>
        </>
      ) : (
        <section className="pricing-details pricing-details-recruit page-container">
          <div className="eyebrow">
            <span className="eyebrow-rule" /> 02 / 02
          </div>
          <div>
            <p>
              Licensing is based on active user count — a deactivated, locked, pending, or suspended user doesn't count
              against your seat total, only people actually using the system do. Minimum licensed seat count is 5.
              Contact us for your quote.
            </p>
            <p>
              If you outgrow your seats, deactivate a user to free one up, or get in touch and we'll add more. Once
              a paid license is active, your seat count holds at what you've licensed — unlike the trial, there's no
              grace-period buffer, so it's worth sizing it with a little room to grow.
            </p>
          </div>
        </section>
      )}
      <section className="pricing-cta-band">
        <div className="page-container pricing-cta-inner">
          <Button variant="site" asChild>
            <Link to={isM3 ? "/m3/trial" : "/recruitlite/trial"}>
              Request a demo <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
