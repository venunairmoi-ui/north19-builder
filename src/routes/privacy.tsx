import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy — North19" },
    { name: "description", content: "North19 Privacy. Content pending." },
    { property: "og:title", content: "Privacy — North19" },
    { property: "og:description", content: "North19 Privacy. Content pending." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PlaceholderPage title="Privacy" legal />,
});
