import { createFileRoute } from "@tanstack/react-router";
import { TrialPage } from "@/components/site/TrialPage";

export const Route = createFileRoute("/recruitlite/trial")({
  head: () => ({ meta: [
    { title: "North19 RecruitLite — Trial — North19" },
    { name: "description", content: "Every CORE feature unlocked for 30 days, unlimited users. No sales call required." },
    { property: "og:title", content: "North19 RecruitLite — Trial — North19" },
    { property: "og:description", content: "Every CORE feature unlocked for 30 days, unlimited users. No sales call required." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <TrialPage kind="recruitlite" />,
});
