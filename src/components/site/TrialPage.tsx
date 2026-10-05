import { AlertTriangle, ArrowDown, ArrowRight, Check, MonitorDown, Server, Laptop } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const trials = {
  m3: {
    product: "M³",
    headline: "Download North19 M³. Start matching invoices today.",
    subhead: "Every feature unlocked for 30 days or 100 invoices, whichever comes first. No sales call required.",
    warning: "You'll likely see a blue 'Windows protected your PC' screen the first time you run the installer. That's because it isn't digitally code-signed yet — a security certificate that costs several hundred dollars a year, which we haven't taken on during early access. It's not a sign anything is wrong with the software. To continue: click More info, then Run anyway.",
  },
  recruitlite: {
    product: "RecruitLite",
    headline: "Download North19 RecruitLite. Start hiring today.",
    subhead: "Every CORE feature unlocked for 30 days, unlimited users. No sales call required.",
    warning: "You'll likely see a blue 'Windows protected your PC' screen the first time you run the installer — it isn't digitally code-signed yet, a cost we haven't taken on during early access. It doesn't mean anything is wrong with the software. To continue: click More info, then Run anyway.",
  },
};

function TrialForm({ warning }: { warning: string }) {
  return <div className="trial-form-column">
    <div className="trial-form-head"><span className="form-icon"><MonitorDown size={22} strokeWidth={1.7} /></span><span>Get the installer</span></div>
    <form className="trial-form" onSubmit={(event) => event.preventDefault()}>
      <div className="field"><Label htmlFor="trial-name">Name</Label><Input id="trial-name" name="name" autoComplete="name" /></div>
      <div className="field"><Label htmlFor="trial-email">Work email</Label><Input id="trial-email" name="email" type="email" autoComplete="email" /></div>
      <div className="field"><Label htmlFor="trial-company">Company</Label><Input id="trial-company" name="company" autoComplete="organization" /></div>
      <div className="field"><Label htmlFor="trial-team">Team size</Label><Input id="trial-team" name="teamSize" inputMode="numeric" /></div>
      <Button type="submit" variant="site" size="download" disabled>Download the trial <ArrowDown size={17} /></Button>
      <p className="form-status">Coming soon</p>
    </form>
    <div className="warning-panel" role="note">
      <div className="warning-title"><AlertTriangle size={19} strokeWidth={1.8} /><h2>Why Windows shows a warning</h2></div>
      <p>{warning}</p>
    </div>
  </div>;
}

export function TrialPage({ kind }: { kind: "m3" | "recruitlite" }) {
  const trial = trials[kind];
  return <>
    <section className="trial-intro page-container">
      <div className="eyebrow"><span className="eyebrow-rule" /> NORTH19 {trial.product.toUpperCase()} / TRIAL</div>
      <div className="trial-title-row"><div><h1>{trial.headline}</h1><p className="trial-subhead">{trial.subhead}</p></div><div className="trial-index" aria-hidden="true">{kind === "m3" ? "M³" : "RL"}</div></div>
    </section>
    <section className="trial-main page-container">
      <div className="trial-details">
        {kind === "m3" ? <>
          <div className="detail-section"><h2>Choose your install</h2><div className="edition-list">
            <div className="edition"><Server size={23} strokeWidth={1.6} /><div><h3>Server edition</h3><p>Multi-user, Docker-based, Postgres. Docker Desktop installs automatically if it isn't already on the machine. A two-field setup wizard (admin email, optional AI key) and you're matching invoices in minutes.</p></div></div>
            <div className="edition"><Laptop size={23} strokeWidth={1.6} /><div><h3>Personal edition</h3><p>Single-user, SQLite, laptop-friendly. Same installer, same two-field setup.</p></div></div>
          </div></div>
          <div className="detail-section"><h2>What's included</h2><p>30 days or 100 processed invoices, whichever comes first. Every feature unlocked — no crippled trial. Unlimited seats during the trial.</p></div>
          <div className="detail-section"><h2>System note</h2><p>Windows installs Docker Desktop for you automatically. Linux runs via a documented manual Docker Compose setup — it runs anywhere Docker runs.</p></div>
        </> : <>
          <div className="detail-section"><h2>What to expect on install</h2><p>Windows 10 (build 19041 or later) or Windows 11, 8GB RAM, and 15–20GB of free disk space. The first build takes 15 minutes or more and needs an internet connection — after that, RecruitLite runs entirely on your own machine. No separate Docker Desktop install required — the installer handles that itself.</p></div>
          <div className="detail-section"><h2>What's included</h2><p>A 30-day CORE trial that starts automatically the moment you register your company — no separate activation step. Unlimited users during the trial, so your whole team can try it before you buy.</p></div>
        </>}
        <div className="trial-cta-line"><Check size={19} /><span>Download now — no credit card, no call.</span><ArrowRight size={18} /></div>
      </div>
      <TrialForm warning={trial.warning} />
    </section>
  </>;
}
