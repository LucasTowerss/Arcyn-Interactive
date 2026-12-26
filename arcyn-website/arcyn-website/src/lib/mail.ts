import { cleanMessage } from "./contact";

const settings = () => ({ key: process.env.RESEND_API_KEY?.trim(), to: process.env.CONTACT_TO_EMAIL?.trim(), from: process.env.CONTACT_FROM_EMAIL?.trim() });

/** Whether messages can be sent. Server only: the values never reach the browser. */
export const mailReady = () => Object.values(settings()).every(Boolean);

/** Sends one message through Resend. To use another service, change only this function. */
export async function sendMail(message: ReturnType<typeof cleanMessage>): Promise<void> {
  const { key, to, from } = settings();
  if (!key || !to || !from) throw new Error("Email is not configured.");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: message.email, subject: `[${message.type}] ${message.subject}`, text: `${message.message}\n\n${message.name}\n${message.email}` }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`The email service answered ${response.status}.`);
}
