import { Suspense } from "react";
import { Container } from "@/components/shared/Container";
import { ApartmentsListing } from "@/components/apartments/ApartmentsListing";

export const metadata = {
  title: "Browse Apartments",
  description: "Filter verified apartments for rent by city, price, bedrooms, and amenities.",
};

export default function ApartmentsPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32">
      <Container>
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Live listings</span>
          <h1 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Browse Apartments
          </h1>
          <p className="mt-3 max-w-xl text-muted">
            Every listing below is verified. Filter by city, budget, and amenities to find the right fit.
          </p>
        </div>
        <Suspense fallback={<div className="text-muted">Loading apartments…</div>}>
          <ApartmentsListing />
        </Suspense>
      </Container>
    </div>
  );
}
