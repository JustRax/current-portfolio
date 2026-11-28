import { contactFields } from "@/config/contact";
import { siteConfig } from "@/config/site";
import type { ContactValues } from "@/lib/contact";
import { escapeHtml } from "@/utils/escape-html";

interface EmailConfig {
  apiKey: string;
  to: string;
  from: string;
}

/** Reads server-side configuration. Returns null when the form is not configured. */
export function getEmailConfig(): EmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;

  if (!apiKey || !from || !to) return null;
  return { apiKey, from, to };
}

/** Sends the contact message through Resend's REST API. Throws on failure. */
export async function sendContactEmail(config: EmailConfig, values: ContactValues): Promise<void> {
  const lines = contactFields.map((field) => ({
    label: field.label,
    value: values[field.name] ?? "",
  }));

  const text = lines.map(({ label, value }) => `${label}: ${value}`).join("\n\n");
  const html = lines
    .map(
      ({ label, value }) =>
        `<p><strong>${escapeHtml(label)}</strong><br />${escapeHtml(value).replace(/\n/g, "<br />")}</p>`,
    )
    .join("");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: values.email,
      subject: `[Portfolio] ${values.subject ?? "New message"}`,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    // Log only the status. The response body and message content may contain personal data.
    throw new Error(`Resend request failed with status ${response.status}`);
  }
}
