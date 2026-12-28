/** Rules of the contact forms, shared by the pages and the server. */
export const INQUIRY_TYPES = ["General inquiry", "Technical support", "Business inquiry", "Partnership", "Feedback"] as const;
/** What people write to LuTore Corp. about. */
export const GROUP_TYPES = ["Business inquiry", "Partnership", "Press", "General inquiry"] as const;

/** And to BlackStone Mechanics. */
export const ENGINE_TYPES = ["InnerRock Engine", "Partnership", "Press", "General inquiry"] as const;

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  type: string;
  message: string;
}
export type ContactErrors = Partial<Record<keyof ContactMessage, string>>;

export const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 } as const;

export function cleanMessage(input: unknown): ContactMessage {
  const source = (typeof input === "object" && input ? input : {}) as Record<string, unknown>;
  const text = (key: string) => (typeof source[key] === "string" ? source[key].trim() : "");
  // Line breaks in these would end up in an email's headers.
  const line = (key: string) => text(key).replace(/\s+/g, " ");
  return { name: line("name"), email: line("email"), subject: line("subject"), type: line("type"), message: text("message") };
}

export function validateMessage(m: ContactMessage, types: readonly string[] = INQUIRY_TYPES): ContactErrors {
  const e: ContactErrors = {};
  if (!m.name) e.name = "Enter your name.";
  else if (m.name.length > LIMITS.name) e.name = `Use ${LIMITS.name} characters or fewer.`;
  if (!m.email) e.email = "Enter your email address, so we can answer.";
  else if (m.email.length > LIMITS.email || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(m.email)) e.email = "Enter a complete email address, such as name@example.com.";
  if (!m.subject) e.subject = "Enter a subject.";
  else if (m.subject.length > LIMITS.subject) e.subject = `Use ${LIMITS.subject} characters or fewer.`;
  if (!types.includes(m.type)) e.type = "Choose what this is about.";
  if (m.message.length < 10) e.message = "Write at least 10 characters.";
  else if (m.message.length > LIMITS.message) e.message = `Use ${LIMITS.message.toLocaleString("en-US")} characters or fewer.`;
  return e;
}
