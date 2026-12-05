"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import {
  CONTACT_LIMITS,
  validateContactForm,
  type ContactValidationResult,
} from "@/lib/validation";
import { cn } from "@/lib/cn";

const INQUIRY_CATEGORIES = [
  "General Inquiry",
  "Internship / Career Opportunity",
  "Project Collaboration",
  "Academic / Competition",
] as const;

type FieldErrors = ContactValidationResult["errors"];

export function ContactFormView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    setSuccessMessage(null);

    const clientCheck = validateContactForm({
      name,
      email,
      category,
      message,
      website,
    });

    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: clientCheck.sanitized.name,
          email: clientCheck.sanitized.email,
          category: clientCheck.sanitized.category,
          message: clientCheck.sanitized.message,
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setServerError(
          payload.error || "Failed to submit message. Please try again.",
        );
        return;
      }

      setSuccessMessage(
        payload.message ||
          "Thank you for reaching out. Your message has been received.",
      );
      setName("");
      setEmail("");
      setCategory("");
      setMessage("");
      setWebsite("");
    } catch {
      setServerError(
        "Network error while sending your message. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={CONTACT_LIMITS.nameMax}
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your full name"
            className={cn(
              "mt-2 h-11 w-full rounded-[var(--radius-control)] border bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none",
              errors.name ? "border-ink" : "border-border-strong",
            )}
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 font-mono text-xs text-ink"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={CONTACT_LIMITS.emailMax}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@example.com"
            className={cn(
              "mt-2 h-11 w-full rounded-[var(--radius-control)] border bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none",
              errors.email ? "border-ink" : "border-border-strong",
            )}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 font-mono text-xs text-ink"
            >
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-category"
          className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
        >
          Category <span className="text-ink-muted/70">(Optional)</span>
        </label>
        <select
          id="contact-category"
          name="category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="mt-2 h-11 w-full rounded-[var(--radius-control)] border border-border-strong bg-surface px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
        >
          <option value="">Select a topic</option>
          {INQUIRY_CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs uppercase tracking-wider text-ink-muted"
          >
            Message <span aria-hidden="true">*</span>
          </label>
          <span className="font-mono text-[11px] text-ink-muted">
            {message.length} / {CONTACT_LIMITS.messageMax}
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={CONTACT_LIMITS.messageMax}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Tell me about the opportunity, project, or question..."
          className={cn(
            "mt-2 w-full rounded-[var(--radius-control)] border bg-surface p-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none",
            errors.message ? "border-ink" : "border-border-strong",
          )}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 font-mono text-xs text-ink"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] border border-ink bg-ink px-6 text-sm font-medium text-ink-inverse transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? "Sending..." : "Send Message"}</span>
        </button>

        <p className="font-mono text-[11px] text-ink-muted">
          Client &amp; server validated · Rate limited
        </p>
      </div>

      {serverError ? (
        <div
          role="alert"
          className="border border-ink bg-surface-elevated p-4 text-sm text-ink"
        >
          {serverError}
        </div>
      ) : null}

      {successMessage ? (
        <div
          role="status"
          className="flex items-start gap-3 border border-border-strong bg-surface-elevated p-4 text-sm text-ink"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{successMessage}</span>
        </div>
      ) : null}
    </form>
  );
}
