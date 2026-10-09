import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/components/site/FaqPage";

export const Route = createFileRoute("/m3/faq")({
  head: () => ({
    meta: [
      { title: "M³ FAQ — North19" },
      {
        name: "description",
        content: "Answers about M³ installation, licensing, data security, ERP connections, and the trial.",
      },
      { property: "og:title", content: "M³ FAQ — North19" },
      {
        property: "og:description",
        content: "Answers about M³ installation, licensing, data security, ERP connections, and the trial.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://north19tech.com/m3/faq" },
      { property: "og:image", content: "https://north19tech.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://north19tech.com/m3/faq" }],
  }),
  component: () => <FaqPage product="m3" />,
});
