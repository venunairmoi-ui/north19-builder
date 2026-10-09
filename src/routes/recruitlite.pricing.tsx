import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/site/PricingPage";

export const Route = createFileRoute("/recruitlite/pricing")({
  head: () => ({ meta: [
    { title: "RecruitLite AI Pricing — North19" },
    { name: "description", content: "Priced by active users, not features held hostage behind a tier. Try the full product first; talk pricing after." },
    { property: "og:title", content: "RecruitLite AI Pricing — North19" },
    { property: "og:description", content: "Priced by active users, not features held hostage behind a tier. Try the full product first; talk pricing after." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://north19tech.com/recruitlite/pricing" },
    { property: "og:image", content: "https://north19tech.com/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
  ], links: [{ rel: "canonical", href: "https://north19tech.com/recruitlite/pricing" }] }),
  component: () => <PricingPage product="recruitlite" />,
});
