import { createFileRoute } from "@tanstack/react-router";
import { FeaturesPage } from "@/components/site/FeaturesPage";

export const Route = createFileRoute("/recruitlite/features")({
  head: () => ({
    meta: [
      { title: "RecruitLite AI Features — North19" },
      {
        name: "description",
        content:
          "RecruitLite AI brings candidates, positions, interviews, offers, compensation, and AI-assisted recruiting onto your own infrastructure.",
      },
      { property: "og:title", content: "RecruitLite AI Features — North19" },
      {
        property: "og:description",
        content:
          "RecruitLite AI brings candidates, positions, interviews, offers, compensation, and AI-assisted recruiting onto your own infrastructure.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://north19tech.com/recruitlite/features" },
      { property: "og:image", content: "https://north19tech.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://north19tech.com/recruitlite/features" }],
  }),
  component: () => <FeaturesPage product="recruitlite" />,
});
