import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, Mail, Check, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContactRequest } from "@/lib/contact-request.functions";

type Fields = { name: string; email: string; message: string };
const empty: Fields = { name: "", email: "", message: "" };

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.message.trim()) e.message = "Please enter a message.";
  return e;
}

function ContactForm() {
  const send = useServerFn(submitContactRequest);
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields({ ...fields, [k]: ev.target.value });

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const e = validate(fields);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      await send({ data: fields });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="trial-form-column contact-form-wrap">
      <div className="trial-form-head">
        <span className="form-icon">
          <Mail size={22} strokeWidth={1.7} />
        </span>
        <span>Send a message</span>
      </div>
      {status === "sent" ? (
        <div className="trial-form trial-success" role="status">
          <Check size={22} />
          <p>
            <strong>Thanks -- we've got your message.</strong> We'll reply at {fields.email} within one business day.
          </p>
        </div>
      ) : (
        <form className="trial-form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              name="name"
              value={fields.name}
              onChange={set("name")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "contact-name-err" : undefined}
              disabled={status === "sending"}
              autoComplete="name"
            />
            {errors.name && (
              <p id="contact-name-err" className="field-error">
                {errors.name}
              </p>
            )}
          </div>
          <div className="field">
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              value={fields.email}
              onChange={set("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "contact-email-err" : undefined}
              disabled={status === "sending"}
              autoComplete="email"
            />
            {errors.email && (
              <p id="contact-email-err" className="field-error">
                {errors.email}
              </p>
            )}
          </div>
          <div className="field">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea
              id="contact-message"
              name="message"
              value={fields.message}
              onChange={set("message")}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "contact-message-err" : undefined}
              disabled={status === "sending"}
              rows={5}
            />
            {errors.message && (
              <p id="contact-message-err" className="field-error">
                {errors.message}
              </p>
            )}
          </div>
          {status === "error" && (
            <p className="form-error" role="alert">
              We couldn't send your message. Please try again in a moment.
            </p>
          )}
          <Button type="submit" variant="site" size="download" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                Sending... <Loader2 size={17} className="animate-spin" />
              </>
            ) : (
              <>
                Send message <ArrowRight size={17} />
              </>
            )}
          </Button>
        </form>
      )}
    </div>
  );
}

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — North19" },
      {
        name: "description",
        content: "Reach North19 in Mumbai, India — send a message or email us directly at venunair.moi@gmail.com.",
      },
      { property: "og:title", content: "Contact — North19" },
      {
        property: "og:description",
        content: "Reach North19 in Mumbai, India — send a message or email us directly.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://north19tech.com/contact" },
      { property: "og:image", content: "https://north19tech.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://north19tech.com/contact" }],
  }),
  component: () => (
    <div className="placeholder-page page-container">
      <div className="eyebrow">
        <span className="eyebrow-rule" />
        North19
      </div>
      <h1>Contact</h1>
      <p className="placeholder-message">
        We're based in Mumbai, India. Send a message using the form below, or email us directly at{" "}
        <a className="contact-mail" href="mailto:venunair.moi@gmail.com">
          venunair.moi@gmail.com
        </a>
        . We reply within one business day.
      </p>
      <ContactForm />
      <div className="placeholder-bottom">
        <Link to="/">
          <ArrowLeft size={17} /> Back to North19
        </Link>
      </div>
    </div>
  ),
});
