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
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <ProductLanding product="recruitlite" />,
});
