import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — North19" },
    { name: "description", content: "North19 Contact. Content pending." },
    { property: "og:title", content: "Contact — North19" },
    { property: "og:description", content: "North19 Contact. Content pending." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PlaceholderPage title="Contact" legal />,
});
