import { createFileRoute } from "@tanstack/react-router";
import { TrialPage } from "@/components/site/TrialPage";

export const Route = createFileRoute("/m3/trial")({
  head: () => ({ meta: [
    { title: "North19 M³ — Trial — North19" },
    { name: "description", content: "Every feature unlocked for 30 days or 100 invoices, whichever comes first. No sales call required." },
    { property: "og:title", content: "North19 M³ — Trial — North19" },
    { property: "og:description", content: "Every feature unlocked for 30 days or 100 invoices, whichever comes first. No sales call required." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <TrialPage kind="m3" />,
});
