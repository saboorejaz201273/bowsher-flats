"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-surface p-10 text-center">
        <CheckCircle2 className="text-accent" size={36} />
        <h3 className="mt-4 font-display text-lg font-semibold text-foreground">Message sent</h3>
        <p className="mt-2 text-sm text-muted">Our team will get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-muted">Full Name</label>
          <input
            required
            className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-muted">Email</label>
          <input
            required
            type="email"
            className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-wide text-muted">Phone</label>
        <input
          type="tel"
          className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          placeholder="+971 5X XXX XXXX"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-wide text-muted">Message</label>
        <textarea
          required
          rows={5}
          className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          placeholder="Tell us what you're looking for..."
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark sm:w-auto"
      >
        Send Message
      </button>
    </form>
  );
}
