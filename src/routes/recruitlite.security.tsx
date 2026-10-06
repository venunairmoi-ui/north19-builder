import { createFileRoute } from "@tanstack/react-router";
import { SecurityPage } from "@/components/site/SecurityPage";

export const Route = createFileRoute("/recruitlite/security")({
  head: () => ({ meta: [
    { title: "RecruitLite AI Security — North19" },
    { name: "description", content: "RecruitLite AI keeps resumes, compensation details, and interview notes on servers you control, not a shared cloud tenant." },
    { property: "og:title", content: "RecruitLite AI Security — North19" },
    { property: "og:description", content: "RecruitLite AI keeps resumes, compensation details, and interview notes on servers you control, not a shared cloud tenant." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <SecurityPage product="recruitlite" />,
});
