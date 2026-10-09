import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/components/site/FaqPage";

export const Route = createFileRoute("/recruitlite/faq")({
  head: () => ({
    meta: [
      { title: "RecruitLite AI FAQ — North19" },
      {
        name: "description",
        content: "Answers about RecruitLite AI installation, candidate data, trial users, and licensed seats.",
      },
      { property: "og:title", content: "RecruitLite AI FAQ — North19" },
      {
        property: "og:description",
        content: "Answers about RecruitLite AI installation, candidate data, trial users, and licensed seats.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://north19tech.com/recruitlite/faq" },
      { property: "og:image", content: "https://north19tech.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://north19tech.com/recruitlite/faq" }],
  }),
  component: () => <FaqPage product="recruitlite" />,
});
