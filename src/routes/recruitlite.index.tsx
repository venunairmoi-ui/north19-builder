import { createFileRoute } from "@tanstack/react-router";
import { ProductLanding } from "@/components/site/ProductLanding";

export const Route = createFileRoute("/recruitlite/")({
  head: () => ({
    meta: [
      { title: "RecruitLite AI — Candidate data on your own servers" },
      {
        name: "description",
        content:
          "Run the full hire pipeline — sourcing to offer — without putting resumes and compensation data in someone else's cloud.",
      },
      { property: "og:title", content: "RecruitLite AI — Candidate data on your own servers" },
      {
        property: "og:description",
        content:
          "Run the full hire pipeline — sourcing to offer — without putting resumes and compensation data in someone else's cloud.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://north19tech.com/recruitlite" },
      { property: "og:image", content: "https://north19tech.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://north19tech.com/recruitlite" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "RecruitLite AI",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Windows",
          description:
            "Run the full hire pipeline — sourcing to offer — without putting resumes and compensation data in someone else's cloud.",
          url: "https://north19tech.com/recruitlite",
        }),
      },
    ],
  }),
  component: () => <ProductLanding product="recruitlite" />,
});
