import { contactFields } from "@/config/contact";

export type ContactValues = Record<string, string>;

export type ContactValidation =
  | { ok: true; values: ContactValues }
  | { ok: false; errors: Record<string, string> };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Validates and sanitizes submitted data against config/contact.ts.
 * - Unknown fields are ignored.
 * - Control characters are stripped.
 * - Single-line fields have line breaks collapsed (prevents email header injection).
 */
export function validateContact(input: unknown): ContactValidation {
  const source = typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};
  const values: ContactValues = {};
  const errors: Record<string, string> = {};

  for (const field of contactFields) {
    const raw = source[field.name];
    let value = typeof raw === "string" ? raw.replace(CONTROL_CHARS, "").trim() : "";

    if (field.type !== "textarea") {
      value = value.replace(/\s*[\r\n]+\s*/g, " ");
    }

    if (!value) {
      if (field.required) errors[field.name] = `${field.label} is required.`;
      continue;
    }

    if (value.length > field.maxLength) {
      errors[field.name] = `${field.label} must be ${field.maxLength} characters or fewer.`;
      continue;
    }

    if (field.minLength && value.length < field.minLength) {
      errors[field.name] = `${field.label} must be at least ${field.minLength} characters.`;
      continue;
    }

    if (field.type === "email" && !EMAIL_PATTERN.test(value)) {
      errors[field.name] = "Enter a valid email address.";
      continue;
    }

    values[field.name] = value;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, values };
}
