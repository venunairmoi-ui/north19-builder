# North19 Builder

Build a multi-page B2B marketing site called "North19" for two on-premise (NOT SaaS/cloud) software products. I'll set the project's Knowledge right after this message with the full brand rules, hard constraints, and design direction — read and follow it before writing any copy or adding any claim on later pages. For this first message, follow the rules below inline.

TECH: Lovable's default stack (React + Tailwind + shadcn/ui), React Router for the routes below, one shared Layout component (header nav + footer) used on every page. No auth needed. Clean, professional, understated B2B software aesthetic for a skeptical technical buyer (CFOs, IT heads, HR managers) — not a flashy consumer SaaS landing page. No stock-photo people, no gradient-mesh hero backgrounds.

HARD RULES (do not break these on any page):
1. Never imply North19 is a single-person/solo-founder company — no About/team/founder content anywhere.
2. Never publish specific prices — every pricing mention ends "Contact us," no invented numbers.
3. The trial is self-serve and downloadable, not a "book a call" gate. Primary CTA site-wide is "Download the trial."
4. Never invent or round any numeric claim (connector counts, seat minimums, trial length, etc.) — only use numbers I give you in copy.
5. Footer must use placeholder text for address/support email (e.g. "[Address — pending]"), never an invented-looking real one.

SITE STRUCTURE — scaffold ALL of these as real routes now (most get a simple "Full content coming soon" placeholder for this first pass; I'll send real copy for the rest in follow-up messages):
- / — Homepage
- /m3, /m3/features, /m3/security, /m3/pricing, /m3/trial, /m3/faq
- /recruitlite, /recruitlite/features, /recruitlite/security, /recruitlite/pricing, /recruitlite/trial, /recruitlite/faq
- /privacy, /terms, /contact — placeholder legal pages, "[Content pending]" style, do not invent legal text

NAVIGATION: on /m3/* pages, header nav = Features · Security · Pricing · FAQ · "Download the trial" (button, rightmost, visually distinct, links to /m3/trial). Same pattern on /recruitlite/* pages for that product. On / (homepage), header is just the North19 logo, no product subnav. Footer identical on every page: North19 wordmark + one-line brand statement, links to both product Landing pages, Privacy / Terms / Contact (placeholder text per rule 5 above). No social links. No "About" or team page, per rule 1.

Build these THREE pages fully now with the exact copy below (light layout/formatting judgment is fine; do not add, remove, or reword any claim or number):

===== HOMEPAGE (/) =====
Headline: Software you own, not software you rent.
Subhead: North19 builds on-premise business applications for SMEs who don't want a SaaS subscription — or a cloud vendor holding their data.

Card 1 — North19 M³: Match every invoice to its PO and goods receipt automatically, on your own server. → Explore M³
Card 2 — North19 RecruitLite: Run your full hire pipeline without putting candidate data in someone else's cloud. → Explore RecruitLite

Trust line: Both products run on infrastructure you control. Nothing leaves your network by default, and nothing has to.

Footer: links to both product tracks, Privacy, Terms, Contact. [PLACEHOLDER — registered address/city, support email, and Privacy/Terms body copy are pending domain registration. Use clearly-marked placeholder text here, not invented-looking real content.]

===== M³ TRIAL PAGE (/m3/trial) =====
Headline: Download North19 M³. Start matching invoices today.
Subhead: Every feature unlocked for 30 days or 100 invoices, whichever comes first. No sales call required.

Form: Name · Work email · Company · Team size → [ Download the trial ] (button can be disabled/"coming soon" for now — no real installer file yet)

Choose your install:
- Server edition — multi-user, Docker-based, Postgres. Docker Desktop installs automatically if it isn't already on the machine. A two-field setup wizard (admin email, optional AI key) and you're matching invoices in minutes.
- Personal edition — single-user, SQLite, laptop-friendly. Same installer, same two-field setup.

Why Windows shows a warning (make this prominent, directly below the download button, NOT a tucked-away FAQ link):
"You'll likely see a blue 'Windows protected your PC' screen the first time you run the installer. That's because it isn't digitally code-signed yet — a security certificate that costs several hundred dollars a year, which we haven't taken on during early access. It's not a sign anything is wrong with the software. To continue: click More info, then Run anyway."

What's included: 30 days or 100 processed invoices, whichever comes first. Every feature unlocked — no crippled trial. Unlimited seats during the trial.
System note: Windows installs Docker Desktop for you automatically. Linux runs via a documented manual Docker Compose setup — it runs anywhere Docker runs.
CTA: Download now — no credit card, no call.

===== RECRUITLITE TRIAL PAGE (/recruitlite/trial) =====
Headline: Download North19 RecruitLite. Start hiring today.
Subhead: Every CORE feature unlocked for 30 days, unlimited users. No sales call required.

Form: Name · Work email · Company · Team size → [ Download the trial ] (disabled/"coming soon" button for now)

What to expect on install: Windows 10 (build 19041 or later) or Windows 11, 8GB RAM, and 15–20GB of free disk space. The first build takes 15 minutes or more and needs an internet connection — after that, RecruitLite runs entirely on your own machine. No separate Docker Desktop install required — the installer handles that itself.

Why Windows shows a warning (prominent, same treatment as M³):
"You'll likely see a blue 'Windows protected your PC' screen the first time you run the installer — it isn't digitally code-signed yet, a cost we haven't taken on during early access. It doesn't mean anything is wrong with the software. To continue: click More info, then Run anyway."

What's included: A 30-day CORE trial that starts automatically the moment you register your company — no separate activation step. Unlimited users during the trial, so your whole team can try it before you buy.
CTA: Download now — no credit card, no call.

Everything else should get a simple "Full content coming soon" placeholder stub for this first pass — I'll send full copy for Security, Landing, Features, Pricing, and FAQ pages (both products) in the next few messages.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9d6b2ee2-6570-40a6-b175-22e4c844b0db).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
