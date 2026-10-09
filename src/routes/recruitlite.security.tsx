import { createFileRoute } from "@tanstack/react-router";
import { SecurityPage } from "@/components/site/SecurityPage";

export const Route = createFileRoute("/recruitlite/security")({
  head: () => ({ meta: [
    { title: "RecruitLite AI Security — North19" },
    { name: "description", content: "RecruitLite AI keeps resumes, compensation details, and interview notes on servers you control, not a shared cloud tenant." },
    { property: "og:title", content: "RecruitLite AI Security — North19" },
    { property: "og:description", content: "RecruitLite AI keeps resumes, compensation details, and interview notes on servers you control, not a shared cloud tenant." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://north19tech.com/recruitlite/security" },
    { property: "og:image", content: "https://north19tech.com/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
  ], links: [{ rel: "canonical", href: "https://north19tech.com/recruitlite/security" }] }),
  component: () => <SecurityPage product="recruitlite" />,
});
