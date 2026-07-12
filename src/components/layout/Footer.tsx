"use client";

import Link from "next/link";
import { Home, Mail, Phone, MapPin } from "lucide-react";
import { SocialIcon, type SocialPlatform } from "@/components/shared/SocialIcon";

const socials: SocialPlatform[] = ["facebook", "instagram", "twitter", "linkedin"];

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/apartments", label: "Apartments" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                <Home size={18} />
              </span>
              Bowsher Flats
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Verified apartments in Bosher, Muscat, with transparent pricing and secure booking — a calmer way to find your next home.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((platform) => (
                <a
                  key={platform}
                  href="#"
                  aria-label={`${platform} link`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-primary hover:text-primary"
                >
                  <SocialIcon platform={platform} size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-muted">Quick Links</h4>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-foreground/80 hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-muted">Legal</h4>
            <ul className="mt-4 space-y-3">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-foreground/80 hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2 text-sm text-foreground/80">
              <div className="flex items-center gap-2"><Phone size={14} /> +968 9446 0999</div>
              <div className="flex items-center gap-2"><Phone size={14} /> +968 9096 6392</div>
              <div className="flex items-center gap-2"><Mail size={14} /> hello@bowsherflats.com</div>
              <div className="flex items-center gap-2"><MapPin size={14} /> Bosher, Muscat, Oman</div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-muted">Newsletter</h4>
            <p className="mt-4 text-sm text-muted">Get new listings and market updates in your inbox.</p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full rounded-full border border-border bg-background px-4 py-2 text-sm outline-none focus:border-primary"
              />
              <button className="shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Bowsher Flats. All rights reserved.</p>
          <p>Designed for renters who expect better.</p>
        </div>
      </div>
    </footer>
  );
}
