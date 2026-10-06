import { createFileRoute } from "@tanstack/react-router";
import { FeaturesPage } from "@/components/site/FeaturesPage";

export const Route = createFileRoute("/m3/features")({
  head: () => ({
    meta: [
      { title: "M³ Features — North19" },
      {
        name: "description",
        content:
          "M³ checks invoices against purchase orders and goods receipts, reads invoices with your choice of AI, and works with your ERP on your own infrastructure.",
      },
      { property: "og:title", content: "M³ Features — North19" },
      {
        property: "og:description",
        content:
          "M³ checks invoices against purchase orders and goods receipts, reads invoices with your choice of AI, and works with your ERP on your own infrastructure.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <FeaturesPage product="m3" />,
});
