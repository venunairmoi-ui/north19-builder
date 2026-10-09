import { createFileRoute } from "@tanstack/react-router";
import { TrialPage } from "@/components/site/TrialPage";

export const Route = createFileRoute("/m3/trial")({
  head: () => ({ meta: [
    { title: "M³ Trial — North19" },
    { name: "description", content: "Every feature unlocked for 30 days or 100 invoices, whichever comes first. No sales call required." },
    { property: "og:title", content: "M³ Trial — North19" },
    { property: "og:description", content: "Every feature unlocked for 30 days or 100 invoices, whichever comes first. No sales call required." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://north19tech.com/m3/trial" },
    { property: "og:image", content: "https://north19tech.com/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
  ], links: [{ rel: "canonical", href: "https://north19tech.com/m3/trial" }] }),
  component: () => <TrialPage kind="m3" />,
});
