import { createFileRoute } from "@tanstack/react-router";
import { ProductLanding } from "@/components/site/ProductLanding";

export const Route = createFileRoute("/m3/")({
  head: () => ({
    meta: [
      { title: "M³ — Three-way matching that doesn't need the cloud" },
      {
        name: "description",
        content:
          "Match every invoice against its PO and goods receipt automatically — on your own server, with the ERP you already use.",
      },
      { property: "og:title", content: "M³ — Three-way matching that doesn't need the cloud" },
      {
        property: "og:description",
        content:
          "Match every invoice against its PO and goods receipt automatically — on your own server, with the ERP you already use.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://north19tech.com/m3" },
      { property: "og:image", content: "https://north19tech.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://north19tech.com/m3" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "M³",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Windows",
          description:
            "Match every invoice against its PO and goods receipt automatically — on your own server, with the ERP you already use.",
          url: "https://north19tech.com/m3",
        }),
      },
    ],
  }),
  component: () => <ProductLanding product="m3" />,
});
