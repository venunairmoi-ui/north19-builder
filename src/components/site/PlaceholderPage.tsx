import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function PlaceholderPage({
  title,
  product,
  body,
}: {
  title: string;
  product?: "m3" | "recruitlite";
  body?: string;
}) {
  const productName = product === "m3" ? "M³" : "RecruitLite AI";
  return (
    <div className="placeholder-page page-container">
      <div className="eyebrow">
        <span className="eyebrow-rule" />
        {product ? productName : "North19"}
      </div>
      <h1>{title}</h1>
      <p className="placeholder-message">{body ?? "Full content coming soon"}</p>
      {product && (
        <Link className="text-link" to={product === "m3" ? "/m3/trial" : "/recruitlite/trial"}>
          Request the trial <ArrowUpRight size={18} />
        </Link>
      )}
      <div className="placeholder-bottom">
        <Link to={product === "m3" ? "/m3" : product === "recruitlite" ? "/recruitlite" : "/"}>
          <ArrowLeft size={17} /> {product ? `Back to ${productName}` : "Back to North19"}
        </Link>
      </div>
    </div>
  );
}
