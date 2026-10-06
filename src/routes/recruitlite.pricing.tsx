import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/site/PricingPage";

export const Route = createFileRoute("/recruitlite/pricing")({
  head: () => ({ meta: [
    { title: "RecruitLite AI Pricing — North19" },
    { name: "description", content: "Priced by active users, not features held hostage behind a tier. Try the full product first; talk pricing after." },
    { property: "og:title", content: "RecruitLite AI Pricing — North19" },
    { property: "og:description", content: "Priced by active users, not features held hostage behind a tier. Try the full product first; talk pricing after." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PricingPage product="recruitlite" />,
});
