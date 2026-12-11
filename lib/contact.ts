/** Contact form validation shared by the client form and the API route. */

export type ContactInput = {
  name: string;
  email: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 20, max: 5000 },
} as const;

/** Minimum time a human plausibly needs to fill in the form. Faster submissions are treated as bots. */
export const MIN_FILL_MS = 3000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < contactLimits.name.min) errors.name = "Please enter your name.";
  else if (name.length > contactLimits.name.max) errors.name = `Please keep your name under ${contactLimits.name.max} characters.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > contactLimits.email.max || !EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";

  if (message.length < contactLimits.message.min)
    errors.message = `Please write at least ${contactLimits.message.min} characters so I have some context.`;
  else if (message.length > contactLimits.message.max)
    errors.message = `Please keep your message under ${contactLimits.message.max} characters.`;

  return errors;
}

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: "validation"; fields: ContactErrors }
  | { ok: false; error: "not_configured" | "rate_limited" | "server" | "bad_request" | "forbidden"; message: string };
