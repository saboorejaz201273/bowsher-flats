import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";

export function CTASection() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-secondary px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <h2 className="relative font-display text-3xl font-semibold text-white sm:text-4xl">
            Ready to Find Your New Home?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/70">
            Book your dream apartment today — verified listings, transparent pricing, and support
            every step of the way.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/apartments"
              className="flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-white transition-transform hover:scale-[1.03] hover:bg-primary-dark"
            >
              Browse Apartments <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/30 bg-white/5 px-7 py-3 font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
