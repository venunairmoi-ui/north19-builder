import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  product: z.enum(["m3", "recruitlite"]),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().min(1).max(150),
  teamSize: z.string().trim().min(1).max(50),
});

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const submitTrialRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => schema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) throw new Error("Email sending is not configured.");
    // Recipient comes from the TRIAL_NOTIFY_EMAIL secret (Project Settings →
    // Secrets). Intentionally no default — if unset, fail honestly like the
    // missing RESEND_API_KEY case rather than emailing a hardcoded address.
    const notifyEmail = process.env["TRIAL_NOTIFY_EMAIL"];
    if (!notifyEmail) throw new Error("Notification email is not configured.");
    const product = data.product === "m3" ? "M³" : "RecruitLite";
    const timestamp = new Date().toISOString();
    const rows: [string, string][] = [
      ["Product", product], ["Name", data.name], ["Work email", data.email],
      ["Company", data.company], ["Team size", data.teamSize], ["Submitted (UTC)", timestamp],
    ];
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env["TRIAL_FROM_EMAIL"] || "North19 Trials <onboarding@resend.dev>",
        to: ["venunair.moi@gmail.com"],
        reply_to: data.email,
        subject: `Trial request — ${product} — ${data.company}`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
        html: `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      throw new Error("Email send failed.");
    }
    return { ok: true };
  });
