import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms of Service — North19" },
    { name: "description", content: "North19's terms of service are pending domain and business registration." },
    { property: "og:title", content: "Terms of Service — North19" },
    { property: "og:description", content: "North19's terms of service are pending domain and business registration." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://north19tech.com/terms" },
    { property: "og:image", content: "https://north19tech.com/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
  ], links: [{ rel: "canonical", href: "https://north19tech.com/terms" }] }),
  component: () => <PlaceholderPage title="Terms of Service" body="This page is pending. North19's terms of service will be published here once our domain and business registration are finalized." />,
});
