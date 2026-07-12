import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/shared/Container";
import { ApartmentCard } from "@/components/shared/ApartmentCard";
import { featuredApartments } from "@/data/apartments";

export function FeaturedApartments() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Handpicked"
            title="Featured Apartments"
            description="A rotating selection of our most-loved, highest-rated homes across the UAE."
          />
          <Link
            href="/apartments"
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            View all apartments <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredApartments.map((apt, i) => (
            <ApartmentCard key={apt.id} apartment={apt} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
