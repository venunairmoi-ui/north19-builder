import { createFileRoute } from "@tanstack/react-router";
import { TrialPage } from "@/components/site/TrialPage";

export const Route = createFileRoute("/recruitlite/trial")({
  head: () => ({ meta: [
    { title: "RecruitLite AI Trial — North19" },
    { name: "description", content: "Every CORE feature unlocked for 30 days, unlimited users. No sales call required." },
    { property: "og:title", content: "RecruitLite AI Trial — North19" },
    { property: "og:description", content: "Every CORE feature unlocked for 30 days, unlimited users. No sales call required." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://north19tech.com/recruitlite/trial" },
    { property: "og:image", content: "https://north19tech.com/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
  ], links: [{ rel: "canonical", href: "https://north19tech.com/recruitlite/trial" }] }),
  component: () => <TrialPage kind="recruitlite" />,
});
