import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/recruitlite/security")({
  head: () => ({ meta: [
    { title: "North19 RecruitLite — Security — North19" },
    { name: "description", content: "Security for North19 RecruitLite. Full content coming soon." },
    { property: "og:title", content: "North19 RecruitLite — Security — North19" },
    { property: "og:description", content: "Security for North19 RecruitLite. Full content coming soon." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PlaceholderPage title="North19 RecruitLite — Security" product="recruitlite" />,
});
