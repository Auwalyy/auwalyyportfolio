"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { contactLimits, validateContact, type ContactErrors, type ContactInput, type ContactResponse } from "@/lib/contact";
import { site } from "@/data/site";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "fallback"; message: string }
  | { kind: "error"; message: string };

const empty: ContactInput = { name: "", email: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function update(field: keyof ContactInput, value: string) {
    startedAt.current ??= Date.now();
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validateContact(next));
  }

  function blur(field: keyof ContactInput) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact(values));
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Hello from ${values.name.trim() || "your portfolio"}`,
  )}&body=${encodeURIComponent(values.message.trim())}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(found).length > 0) {
      const first = (["name", "email", "message"] as const).find((f) => found[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      const data = (await res.json()) as ContactResponse;
      if (data.ok) {
        setStatus({ kind: "success" });
        setValues(empty);
        setTouched({});
        startedAt.current = null;
      } else if (data.error === "validation") {
        setErrors(data.fields);
        setStatus({ kind: "idle" });
      } else if (data.error === "not_configured") {
        setStatus({ kind: "fallback", message: "The form isn't connected to email on this deployment yet." });
      } else {
        setStatus({ kind: "error", message: data.message });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Check your connection and try again." });
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center rounded-xl border border-border bg-surface/60 p-8">
        <CheckCircle2 className="size-8 text-success" strokeWidth={1.75} aria-hidden />
        <h3 className="mt-4 text-xl font-semibold text-fg">Message sent.</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">
          Thanks for reaching out. I read every message and will reply to the email you provided.
        </p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className={buttonClasses("secondary", "sm", "mt-6")}>
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status.kind === "submitting";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="contact-form-title"
      className="rounded-xl border border-border bg-surface/60 p-6 sm:p-8"
    >
      <h3 id="contact-form-title" className="text-lg font-semibold text-fg">
        Send a message
      </h3>
      <p className="mt-1 text-sm text-fg-muted">I usually reply within a couple of days.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={touched.name ? errors.name : undefined}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={contactLimits.name.max}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={touched.name && errors.name ? true : undefined}
            aria-describedby={touched.name && errors.name ? "name-error" : undefined}
            className={inputClass(Boolean(touched.name && errors.name))}
          />
        </Field>
        <Field label="Email" name="email" error={touched.email ? errors.email : undefined}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={contactLimits.email.max}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={touched.email && errors.email ? true : undefined}
            aria-describedby={touched.email && errors.email ? "email-error" : undefined}
            className={inputClass(Boolean(touched.email && errors.email))}
          />
        </Field>
        <Field label="Message" name="message" error={touched.message ? errors.message : undefined} className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={contactLimits.message.max}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
            placeholder="What are you building, and how can I help?"
            aria-invalid={touched.message && errors.message ? true : undefined}
            aria-describedby={touched.message && errors.message ? "message-error" : "message-count"}
            className={cn(inputClass(Boolean(touched.message && errors.message)), "h-auto resize-y py-3 leading-relaxed")}
          />
          <p id="message-count" className="mt-1.5 text-right font-mono text-[11px] text-fg-subtle">
            {values.message.trim().length} / {contactLimits.message.max}
          </p>
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input ref={honeypot} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status.kind === "error" && (
          <p className="mt-5 flex items-start gap-2 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-600 dark:text-red-300">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>
              {status.message} You can also email me at{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-2">
                {site.email}
              </a>
              .
            </span>
          </p>
        )}
        {status.kind === "fallback" && (
          <div className="mt-5 rounded-md border border-border-strong bg-surface-2 px-4 py-3 text-sm text-fg-muted">
            <p>{status.message} Your message is ready to send from your email app instead:</p>
            <a href={mailto} className={buttonClasses("secondary", "sm", "mt-3")}>
              <Mail className="size-3.5" aria-hidden />
              Open in email app
            </a>
          </div>
        )}
      </div>

      <button type="submit" disabled={submitting} className={buttonClasses("primary", "md", "group mt-6 w-full sm:w-auto")}>
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            Send message
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "block h-11 w-full rounded-md border bg-bg px-3.5 text-[15px] text-fg placeholder:text-fg-subtle transition-[border-color,box-shadow] outline-none",
    "focus:border-accent focus:ring-3 focus:ring-accent/15",
    invalid ? "border-red-500/60" : "border-border-strong",
  );
}

function Field({
  label,
  name,
  error,
  className,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-[13px] font-medium text-fg">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-[13px] text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
