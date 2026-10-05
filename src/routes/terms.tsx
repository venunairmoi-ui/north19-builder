import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms — North19" },
    { name: "description", content: "North19 Terms. Content pending." },
    { property: "og:title", content: "Terms — North19" },
    { property: "og:description", content: "North19 Terms. Content pending." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PlaceholderPage title="Terms" legal />,
});
