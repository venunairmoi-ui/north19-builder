import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/recruitlite/pricing")({
  head: () => ({ meta: [
    { title: "North19 RecruitLite — Pricing — North19" },
    { name: "description", content: "Pricing for North19 RecruitLite. Full content coming soon." },
    { property: "og:title", content: "North19 RecruitLite — Pricing — North19" },
    { property: "og:description", content: "Pricing for North19 RecruitLite. Full content coming soon." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PlaceholderPage title="North19 RecruitLite — Pricing" product="recruitlite" />,
});
