import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/m3/faq")({
  head: () => ({ meta: [
    { title: "M³ FAQ — North19" },
    { name: "description", content: "Faq for North19 M³. Full content coming soon." },
    { property: "og:title", content: "M³ FAQ — North19" },
    { property: "og:description", content: "Faq for North19 M³. Full content coming soon." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PlaceholderPage title="North19 M³ — Faq" product="m3" />,
});
