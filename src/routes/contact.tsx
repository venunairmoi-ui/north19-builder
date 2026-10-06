import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — North19" },
      {
        name: "description",
        content:
          "Reach North19 in Mumbai, India at venunair.moi@gmail.com, or use the trial request forms — we follow up on every submission.",
      },
      { property: "og:title", content: "Contact — North19" },
      {
        property: "og:description",
        content:
          "Reach North19 at venunair.moi@gmail.com, or use the trial request forms — we follow up on every submission.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <div className="placeholder-page page-container">
      <div className="eyebrow">
        <span className="eyebrow-rule" />
        North19
      </div>
      <h1>Contact</h1>
      <p className="placeholder-message">
        We're based in Mumbai, India. For now, reach us directly at{" "}
        <a className="contact-mail" href="mailto:venunair.moi@gmail.com">
          venunair.moi@gmail.com
        </a>
        , or use the trial request forms — we follow up on every submission. Full registered business details will be
        published here once domain and business registration are complete.
      </p>
      <div className="contact-trial-links">
        <Link className="text-link" to="/m3/trial">
          Request the M³ trial <ArrowUpRight size={18} />
        </Link>

        <Link className="text-link" to="/recruitlite/trial">
          Request the RecruitLite AI trial <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="placeholder-bottom">
        <Link to="/">
          <ArrowLeft size={17} /> Back to North19
        </Link>
      </div>
    </div>
  ),
});
