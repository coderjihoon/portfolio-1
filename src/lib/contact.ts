import { Resend } from "resend";

import type { ContactPayload } from "@/types/site";

const apiKey = process.env.RESEND_API_KEY;

function getResendClient() {
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  return new Resend(apiKey);
}

export function renderContactEmail(payload: ContactPayload) {
  return [
    "New contact form submission",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");
}

export async function sendContactEmail(payload: ContactPayload) {
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!to || !from) {
    throw new Error("CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is not configured.");
  }

  const resend = getResendClient();

  await resend.emails.send({
    from,
    to,
    replyTo: payload.email,
    subject: `[Portfolio Contact] ${payload.name}`,
    text: renderContactEmail(payload),
  });
}
