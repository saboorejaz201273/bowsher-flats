"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function BookVisitForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-surface p-6 text-center">
        <CheckCircle2 className="text-accent" size={32} />
        <p className="mt-3 font-display font-semibold text-foreground">Visit request sent</p>
        <p className="mt-1 text-sm text-muted">An agent will confirm your time slot shortly.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-3 rounded-2xl border border-border bg-surface p-6"
    >
      <h3 className="font-display text-base font-semibold text-foreground">Book a Visit</h3>
      <input
        required
        placeholder="Full name"
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
      />
      <input
        required
        type="tel"
        placeholder="Phone number"
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
      />
      <input
        type="date"
        required
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
      />
      <button
        type="submit"
        className="w-full rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
      >
        Request Visit
      </button>
    </form>
  );
}
