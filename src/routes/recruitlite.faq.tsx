import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/components/site/FaqPage";

export const Route = createFileRoute("/recruitlite/faq")({
  head: () => ({ meta: [
    { title: "RecruitLite FAQ — North19" },
    { name: "description", content: "Answers about North19 RecruitLite installation, candidate data, trial users, and licensed seats." },
    { property: "og:title", content: "RecruitLite FAQ — North19" },
    { property: "og:description", content: "Answers about North19 RecruitLite installation, candidate data, trial users, and licensed seats." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <FaqPage product="recruitlite" />,
});
