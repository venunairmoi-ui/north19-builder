import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy — North19" },
    { name: "description", content: "What North19 collects through its contact and trial request forms, why, and how to reach us about it." },
    { property: "og:title", content: "Privacy Policy — North19" },
    { property: "og:description", content: "What North19 collects through its contact and trial request forms, why, and how to reach us about it." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://north19tech.com/privacy" },
    { property: "og:image", content: "https://north19tech.com/og-image.png" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
  ], links: [{ rel: "canonical", href: "https://north19tech.com/privacy" }] }),
  component: () => (
    <LegalPage
      title="Privacy Policy"
      updated="October 11, 2026"
      intro="This explains what North19 collects when you use north19tech.com, why, and how to reach us about it."
      sections={[
        {
          heading: "What we collect",
          paragraphs: [
            "We collect only what you give us directly through this site. There's no account system, no cookies, and no analytics or advertising trackers running on north19tech.com.",
          ],
          list: [
            "Contact form: your name, email address, and message.",
            "Trial request form: your name, work email, company name, and team size.",
            "Standard web server logs that any hosting provider keeps automatically (IP address, browser type, pages requested) — we don't use these for marketing or profiling, only for basic security and uptime troubleshooting.",
          ],
        },
        {
          heading: "How we use it",
          paragraphs: [
            "We use what you submit for one purpose: to respond to you — answering your message, or setting up and following up on a trial of M³ or RecruitLite AI. We don't use it for advertising, don't build marketing profiles from it, and don't sell or rent it to anyone.",
          ],
        },
        {
          heading: "Who else sees it",
          paragraphs: [
            "Submissions are delivered to our inbox through Resend, the email service we use to send form notifications — Resend processes the message only to deliver it to us; it isn't stored in a separate database on our end. The installers you download come from GitHub Releases — downloading one is a request to GitHub's servers like any other file download, and isn't something we track. Our website itself runs on Hostinger's hosting platform.",
          ],
        },
        {
          heading: "Cookies and tracking",
          paragraphs: [
            "north19tech.com doesn't set its own cookies and doesn't run Google Analytics, advertising pixels, or any other tracking script. If that changes, we'll update this page.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "Messages and trial requests live in our email inbox for as long as useful to the conversation they came from — we don't maintain a separate marketing database of contacts.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "You can ask us what we hold about you, correct it, or delete it, at any time — email info@north19tech.com and we'll handle it directly, no account or login required.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "This site is intended for business contacts evaluating or using our software, not for children, and we don't knowingly collect information from anyone under 18.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "If how we handle data changes in a meaningful way, we'll update this page and change the date at the top.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: ["Questions about this policy: info@north19tech.com. North19 Technologies, Mumbai, India."],
        },
      ]}
    />
  ),
});
