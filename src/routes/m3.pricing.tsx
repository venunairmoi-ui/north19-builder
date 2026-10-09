import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/site/PricingPage";

export const Route = createFileRoute("/m3/pricing")({
  head: () => ({ meta: [
    { title: "M³ Pricing — North19" },
    { name: "description", content: "Pricing is a conversation, not a page — every SME's invoice volume and seat count is different. Try the full product first; talk pricing after." },
    { property: "og:title", content: "M³ Pricing — North19" },
    { property: "og:description", content: "Pricing is a conversation, not a page — every SME's invoice volume and seat count is different. Try the full product first; talk pricing after." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://north19tech.com/m3/pricing" },
    { property: "og:image", content: "https://north19tech.com/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
  ], links: [{ rel: "canonical", href: "https://north19tech.com/m3/pricing" }] }),
  component: () => <PricingPage product="m3" />,
});
