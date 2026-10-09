import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const questions = {
  m3: [
    {
      question: "Is our data safe if this isn't a cloud product?",
      answer:
        "That's the point — M³ runs on your own server or laptop, behind your existing firewall. Point the AI reading step at a local model and invoice data never has to leave your network at all — or use a hosted provider like Gemini, GPT, or Claude if you'd rather not run your own model. Either way, it's your choice, switchable anytime.",
    },
    {
      question: "What happens if North19 stops operating as a business?",
      answer:
        "Your license file is offline and signed — it keeps the software working with no phone-home dependency, whatever happens to us as a company.",
    },
    {
      question: "Can our own IT team install this without us?",
      answer:
        "Yes. A two-field setup wizard (admin email, optional AI key) is the entire configuration step. Docker Desktop installs automatically on Windows if it isn't already there.",
    },
    {
      question: "What if we outgrow our 3 seats, or the trial ends?",
      answer:
        "A 10-day grace period covers seat overages — nothing breaks immediately. After the trial, it's seat-based perpetual licensing.",
    },
    {
      question: "Does this replace our ERP?",
      answer:
        "No — M³ is a matching layer that connects to the ERP you already use (Odoo, Zoho Books, Tally, or a generic REST API), or Excel/CSV if you don't run one at all.",
    },
    {
      question: "Why does Windows show a security warning when I install it?",
      answer:
        "Our installer isn't code-signed yet — that's a paid certificate we haven't taken on during early access, not a sign anything's wrong. Click \"More info,\" then \"Run anyway.\" Full details are on the trial page.",
    },
  ],
  recruitlite: [
    {
      question: "Where does candidate data actually go?",
      answer:
        "Nowhere but your own server. RecruitLite is on-prem by design — there's no cloud tenant your candidates' resumes and compensation data could sit in.",
    },
    {
      question: "Do we need to install Docker Desktop ourselves?",
      answer: "No — the installer handles everything itself.",
    },
    {
      question: "How long does setup actually take?",
      answer:
        "The first build takes 15 minutes or more and needs an internet connection to pull everything down. After that, it runs entirely on your own machine. You'll want Windows 10 (build 19041+) or Windows 11, 8GB RAM, and 15–20GB free disk space.",
    },
    {
      question: "How many people can try it during the trial?",
      answer:
        "As many as you like — the trial is unlimited on users, specifically so your whole team can try it before you buy.",
    },
    {
      question: "What if we outgrow our licensed seat count?",
      answer:
        "Deactivate a user to free up a seat, or contact us and we'll add more. Once a paid license is active your seat count holds at what you've licensed (5-seat minimum) — there's no grace-period buffer, so it's worth leaving a little headroom when you choose your count. The trial itself has no cap at all.",
    },
    {
      question: "Why does Windows show a security warning when I install it?",
      answer:
        'The installer isn\'t code-signed yet — a paid certificate we haven\'t taken on during early access, not a sign anything\'s wrong. Click "More info," then "Run anyway."',
    },
  ],
};

export function FaqPage({ product }: { product: "m3" | "recruitlite" }) {
  const name = product === "m3" ? "M³" : "RecruitLite AI";
  return (
    <>
      <section className="faq-hero page-container">
        <div className="eyebrow">
          <span className="eyebrow-rule" /> {name.toUpperCase()} / FAQ
        </div>
        <h1>{name} — FAQ</h1>
        <div className="section-baseline">
          <span>01 / 06</span>
          <span>FAQ</span>
        </div>
      </section>
      <section className="faq-band">
        <div className="page-container faq-layout">
          <Accordion type="single" collapsible className="faq-list">
            {questions[product].map(({ question, answer }, index) => (
              <AccordionItem key={question} value={`question-${index}`} className="faq-item">
                <AccordionTrigger className="faq-question">
                  <span className="item-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{question}</span>
                </AccordionTrigger>
                <AccordionContent className="faq-answer">{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <div className="faq-footer page-container">
        <Button variant="site" asChild>
          <Link to={product === "m3" ? "/m3/trial" : "/recruitlite/trial"}>
            Request a demo <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </>
  );
}
