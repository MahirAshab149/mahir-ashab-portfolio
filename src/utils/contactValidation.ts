export interface ContactInput {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

export interface ValidatedContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactValidationResult =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; data: ValidatedContactData }
  | { ok: false; error: string; fieldErrors: Partial<Record<keyof ValidatedContactData, string>> };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(input: ContactInput): ContactValidationResult {
  const honeypotValue = typeof input.website === 'string' ? input.website.trim() : '';
  if (honeypotValue.length > 0) {
    return { ok: true, honeypot: true };
  }

  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const subject = typeof input.subject === 'string' ? input.subject.trim() : '';
  const message = typeof input.message === 'string' ? input.message.trim() : '';

  const fieldErrors: Partial<Record<keyof ValidatedContactData, string>> = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = 'Please enter your name (2–100 characters).';
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 150) {
    fieldErrors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3 || subject.length > 150) {
    fieldErrors.subject = 'Please enter a subject (3–150 characters).';
  }

  if (message.length < 10 || message.length > 2500) {
    fieldErrors.message = 'Please write a message between 10 and 2,500 characters.';
  }

  const firstError =
    fieldErrors.name ||
    fieldErrors.email ||
    fieldErrors.subject ||
    fieldErrors.message;

  if (firstError) {
    return { ok: false, error: firstError, fieldErrors };
  }

  return {
    ok: true,
    honeypot: false,
    data: { name, email, subject, message },
  };
}
