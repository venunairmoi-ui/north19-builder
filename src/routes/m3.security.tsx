import { createFileRoute } from "@tanstack/react-router";
import { SecurityPage } from "@/components/site/SecurityPage";

export const Route = createFileRoute("/m3/security")({
  head: () => ({
    meta: [
      { title: "M³ Security — North19" },
      {
        name: "description",
        content:
          "M³ runs on your own server or laptop. There's no cloud version to opt out of — this is the only version.",
      },
      { property: "og:title", content: "M³ Security — North19" },
      {
        property: "og:description",
        content:
          "M³ runs on your own server or laptop. There's no cloud version to opt out of — this is the only version.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://north19tech.com/m3/security" },
      { property: "og:image", content: "https://north19tech.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://north19tech.com/m3/security" }],
  }),
  component: () => <SecurityPage product="m3" />,
});
