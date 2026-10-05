import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — North19" },
    { name: "description", content: "North19 contact details are pending domain registration. Use the trial download forms in the meantime." },
    { property: "og:title", content: "Contact — North19" },
    { property: "og:description", content: "North19 contact details are pending domain registration. Use the trial download forms in the meantime." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PlaceholderPage title="Contact" body="Full contact details (registered address, support email) will be published here once our domain is registered. For now, please use the trial download forms — we follow up on every submission." />,
});
