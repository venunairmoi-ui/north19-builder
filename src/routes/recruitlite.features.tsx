import { createFileRoute } from "@tanstack/react-router";
import { FeaturesPage } from "@/components/site/FeaturesPage";

export const Route = createFileRoute("/recruitlite/features")({
  head: () => ({ meta: [
    { title: "RecruitLite Features — North19" },
    { name: "description", content: "North19 RecruitLite brings candidates, positions, interviews, offers, compensation, and AI-assisted recruiting onto your own infrastructure." },
    { property: "og:title", content: "RecruitLite Features — North19" },
    { property: "og:description", content: "North19 RecruitLite brings candidates, positions, interviews, offers, compensation, and AI-assisted recruiting onto your own infrastructure." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <FeaturesPage product="recruitlite" />,
});
