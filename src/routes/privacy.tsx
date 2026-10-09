import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy — North19" },
    { name: "description", content: "North19's privacy policy is pending domain and business registration." },
    { property: "og:title", content: "Privacy Policy — North19" },
    { property: "og:description", content: "North19's privacy policy is pending domain and business registration." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://north19tech.com/privacy" },
    { property: "og:image", content: "https://north19tech.com/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
  ], links: [{ rel: "canonical", href: "https://north19tech.com/privacy" }] }),
  component: () => <PlaceholderPage title="Privacy Policy" body="This page is pending. North19's privacy policy will be published here once our domain and business registration are finalized. In the meantime, if you have a privacy question, please reach out via the Contact page." />,
});
