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
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <ProductLanding product="m3" />,
});
