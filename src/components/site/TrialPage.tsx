import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Loader2,
  Server,
  Laptop,
  Download,
  FileText,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { submitTrialRequest } from "@/lib/trial-request.functions";

const RELEASE_BASE = "https://github.com/venunairmoi-ui/north19-builder/releases/download/installers-v2";
const installers = {
  m3Server: `${RELEASE_BASE}/AP3WayMatchSetup.exe`,
  m3Personal: `${RELEASE_BASE}/AP3WayMatchSetup-Personal.exe`,
  recruitlite: `${RELEASE_BASE}/RecruitLiteSetup.exe`,
  recruitliteOffline: `${RELEASE_BASE}/RecruitLiteSetup-Offline.exe`,
};

const docs = {
  m3MinReqs: "/documents/M3-Minimum-Requirements.pdf",
  m3Manual: "/documents/M3-User-Manual.pdf",
  recruitliteMinReqs: "/documents/RecruitLite-AI-Minimum-Requirements.pdf",
  recruitliteManual: "/documents/RecruitLite-AI-User-Manual.pdf",
};

const trials = {
  m3: {
    product: "M³",
    headline: "Download M³. Start matching invoices today.",
    subhead:
      "Free for 30 days or 100 invoices, whichever comes first — every feature unlocked, no sales call required to get started.",
    warning:
      "You'll likely see a blue 'Windows protected your PC' screen the first time you run the installer. That's because it isn't digitally code-signed yet — a security certificate that costs several hundred dollars a year, which we haven't taken on during early access. It's not a sign anything is wrong with the software. To continue: click More info, then Run anyway.",
  },
  recruitlite: {
    product: "RecruitLite AI",
    headline: "Download RecruitLite AI. Start hiring today.",
    subhead: "Free for 30 days, every CORE feature unlocked, unlimited users — no sales call required to get started.",
    warning:
      "You'll likely see a blue 'Windows protected your PC' screen the first time you run the installer — it isn't digitally code-signed yet, a cost we haven't taken on during early access. It doesn't mean anything is wrong with the software. To continue: click More info, then Run anyway.",
  },
};

type Fields = { name: string; email: string; company: string; teamSize: string };
const empty: Fields = { name: "", email: "", company: "", teamSize: "" };

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!f.email.trim()) e.email = "Please enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.company.trim()) e.company = "Please enter your company.";
  if (!f.teamSize.trim()) e.teamSize = "Please enter your team size.";
  return e;
}

function TrialForm({ kind }: { kind: "m3" | "recruitlite" }) {
  const send = useServerFn(submitTrialRequest);
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement>) =>
    setFields({ ...fields, [k]: ev.target.value });

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const e = validate(fields);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      await send({ data: { product: kind, ...fields } });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const field = (k: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="field">
      <Label htmlFor={`trial-${k}`}>{label}</Label>
      <Input
        id={`trial-${k}`}
        name={k}
        value={fields[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `trial-${k}-err` : undefined}
        disabled={status === "sending"}
        {...props}
      />
      {errors[k] && (
        <p id={`trial-${k}-err`} className="field-error">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <div className="trial-form-wrap">
      <h2 className="trial-form-heading">Request a demo</h2>
      <div className="trial-form-column">
      {status === "sent" ? (
        <div className="trial-form trial-success" role="status">
          <Check size={22} />
          <p>
            <strong>Thanks — we've got your request.</strong> We'll be in touch at {fields.email} to schedule your demo
            within one business day.
          </p>
        </div>
      ) : (
        <form className="trial-form" onSubmit={onSubmit} noValidate>
          {field("name", "Name", { autoComplete: "name" })}
          {field("email", "Work email", { type: "email", autoComplete: "email" })}
          {field("company", "Company", { autoComplete: "organization" })}
          {field("teamSize", "Team size", { inputMode: "numeric" })}
          {status === "error" && (
            <p className="form-error" role="alert">
              We couldn't send your request. Please try again in a moment.
            </p>
          )}
          <Button type="submit" variant="site" size="download" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                Sending… <Loader2 size={17} className="animate-spin" />
              </>
            ) : (
              <>
                Request a demo <ArrowRight size={17} />
              </>
            )}
          </Button>
        </form>
      )}
      </div>
    </div>
  );
}

export function TrialPage({ kind }: { kind: "m3" | "recruitlite" }) {
  const trial = trials[kind];
  return (
    <>
      <section className="trial-intro page-container">
        <div className="eyebrow">
          <span className="eyebrow-rule" /> {trial.product.toUpperCase()} / DOWNLOAD
        </div>
        <div className="trial-title-row">
          <div>
            <h1>{trial.headline}</h1>
            <p className="trial-subhead">{trial.subhead}</p>
          </div>
          <div className="trial-index" aria-hidden="true">
            {kind === "m3" ? "M³" : "RL"}
          </div>
        </div>
      </section>
      <section className="trial-main page-container">
        <div className="trial-details">
          {kind === "m3" ? (
            <>
              <div className="detail-section">
                <h2>Download a trial</h2>
                <div className="download-panel">
                <div className="edition-list">
                  <div className="edition">
                    <Server size={23} strokeWidth={1.6} />
                    <div>
                      <h3>Server edition</h3>
                      <p>
                        Multi-user, Docker-based, Postgres. Docker Desktop installs automatically if it isn't already on
                        the machine. A two-field setup wizard (admin email, optional AI key) and you're matching
                        invoices in minutes.
                      </p>
                      <Button asChild variant="outline" size="download" className="download-action">
                        <a href={installers.m3Server} download>
                          <Download size={17} aria-hidden="true" /> Download Server installer (4.3 MB)
                        </a>
                      </Button>
                    </div>
                  </div>
                  <div className="edition">
                    <Laptop size={23} strokeWidth={1.6} />
                    <div>
                      <h3>Personal edition</h3>
                      <p>Single-user, SQLite, laptop-friendly. Same installer, same two-field setup.</p>
                      <Button asChild variant="outline" size="download" className="download-action">
                        <a href={installers.m3Personal} download>
                          <Download size={17} aria-hidden="true" /> Download Personal installer (4.3 MB)
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="edition-list download-docs">
                  <div className="edition">
                    <FileText size={23} strokeWidth={1.6} />
                    <div>
                      <h3>Minimum requirements</h3>
                      <p>
                        What your server or laptop needs before you install — OS, RAM, disk space, and Docker
                        prerequisites.
                      </p>
                      <Button asChild variant="outline" size="download" className="download-action">
                        <a href={docs.m3MinReqs} download>
                          <Download size={17} aria-hidden="true" /> Download PDF
                        </a>
                      </Button>
                    </div>
                  </div>
                  <div className="edition">
                    <BookOpen size={23} strokeWidth={1.6} />
                    <div>
                      <h3>User manual</h3>
                      <p>Setup wizard walkthrough, ERP connector configuration, and day-to-day matching workflow.</p>
                      <Button asChild variant="outline" size="download" className="download-action">
                        <a href={docs.m3Manual} download>
                          <Download size={17} aria-hidden="true" /> Download PDF
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="warning-panel" role="note">
                  <div className="warning-title">
                    <AlertTriangle size={19} strokeWidth={1.8} />
                    <h2>Why Windows shows a warning</h2>
                  </div>
                  <p>{trial.warning}</p>
                </div>
                </div>
              </div>
              <div className="detail-section">
                <h2>What's included</h2>
                <p>
                  30 days or 100 processed invoices, whichever comes first. Every feature unlocked — no crippled trial.
                  Unlimited seats during the trial.
                </p>
              </div>
              <div className="detail-section">
                <h2>System note</h2>
                <p>
                  Windows installs Docker Desktop for you automatically. Linux runs via a documented manual Docker
                  Compose setup — it runs anywhere Docker runs.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="detail-section">
                <h2>Download a trial</h2>
                <div className="download-panel">
                <p>
                  Windows 10 (build 19041 or later) or Windows 11, 8GB RAM, and 15–20GB of free disk space. The first
                  build takes 15 minutes or more and needs an internet connection — after that, RecruitLite runs
                  entirely on your own machine. No separate Docker Desktop install required — the installer handles that
                  itself.
                </p>
                <Button asChild variant="outline" size="download" className="download-action">
                  <a href={installers.recruitlite} download>
                    <Download size={17} aria-hidden="true" /> Download installer (133 MB)
                  </a>
                </Button>
                <p className="offline-note">
                  No internet access at setup time?{" "}
                  <a href={installers.recruitliteOffline} download>
                    Download the offline installer instead (594 MB)
                  </a>
                  {" "}— same installer, with the first-build download bundled in up front.
                </p>
                <div className="edition-list download-docs">
                  <div className="edition">
                    <FileText size={23} strokeWidth={1.6} />
                    <div>
                      <h3>Minimum requirements</h3>
                      <p>
                        Windows 10/11, 8GB RAM, 15–20GB free disk space, and an internet connection for the first build (not needed if you use the offline installer below).
                      </p>
                      <Button asChild variant="outline" size="download" className="download-action">
                        <a href={docs.recruitliteMinReqs} download>
                          <Download size={17} aria-hidden="true" /> Download PDF
                        </a>
                      </Button>
                    </div>
                  </div>
                  <div className="edition">
                    <BookOpen size={23} strokeWidth={1.6} />
                    <div>
                      <h3>User manual</h3>
                      <p>Company registration, CORE feature walkthrough, and day-to-day hiring workflow.</p>
                      <Button asChild variant="outline" size="download" className="download-action">
                        <a href={docs.recruitliteManual} download>
                          <Download size={17} aria-hidden="true" /> Download PDF
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="warning-panel" role="note">
                  <div className="warning-title">
                    <AlertTriangle size={19} strokeWidth={1.8} />
                    <h2>Why Windows shows a warning</h2>
                  </div>
                  <p>{trial.warning}</p>
                </div>
                </div>
              </div>
              <div className="detail-section">
                <h2>What's included</h2>
                <p>
                  A 30-day CORE trial that starts automatically the moment you register your company — no separate
                  activation step. Unlimited users during the trial, so your whole team can try it before you buy.
                </p>
              </div>
            </>
          )}
          <div className="trial-cta-line">
            <Check size={19} />
            <span>Free to download — no request required. Want a demo instead?</span>
            <ArrowRight size={18} />
          </div>
        </div>
        <TrialForm kind={kind} />
      </section>
    </>
  );
}
