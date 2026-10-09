import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(1).max(4000),
});

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const submitContactRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => schema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) throw new Error("Email sending is not configured.");
    // Same inbox the trial-request forms already deliver to. No hardcoded
    // fallback -- fail honestly if the secret isn't set.
    const notifyEmail = process.env["TRIAL_NOTIFY_EMAIL"];
    if (!notifyEmail) throw new Error("Notification email is not configured.");
    const timestamp = new Date().toISOString();
    const rows: [string, string][] = [
      ["Name", data.name], ["Email", data.email], ["Submitted (UTC)", timestamp],
    ];
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env["TRIAL_FROM_EMAIL"] || "North19 Contact <onboarding@resend.dev>",
        to: [notifyEmail],
        reply_to: data.email,
        subject: `Contact form -- ${data.name}`,
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${data.message}`,
        html: `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table><p><b>Message</b></p><p>${esc(data.message).replace(/\n/g, "<br>")}</p>`,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      throw new Error("Email send failed.");
    }
    return { ok: true };
  });
