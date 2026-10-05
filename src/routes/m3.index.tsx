import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/m3/")({
  head: () => ({ meta: [
    { title: "North19 M³ — North19" },
    { name: "description", content: "North19 M³ on-premise software." },
    { property: "og:title", content: "North19 M³ — North19" },
    { property: "og:description", content: "North19 M³ on-premise software." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PlaceholderPage title="North19 M³" product="m3" />,
});
