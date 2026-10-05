import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/recruitlite/")({
  head: () => ({ meta: [
    { title: "North19 RecruitLite — North19" },
    { name: "description", content: "North19 RecruitLite on-premise software." },
    { property: "og:title", content: "North19 RecruitLite — North19" },
    { property: "og:description", content: "North19 RecruitLite on-premise software." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PlaceholderPage title="North19 RecruitLite" product="recruitlite" />,
});
