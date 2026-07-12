import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/shared/Container";
import { cities } from "@/data/content";

export function PopularLocations() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Where to look"
          title="Popular Locations"
          description="The five emirates our tenants search most, each with its own pace and personality."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {cities.map((city) => (
            <Link
              key={city.id}
              href={`/apartments?city=${encodeURIComponent(city.name)}`}
              className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl p-5"
            >
              <Image
                src={city.image}
                alt={city.name}
                fill
                sizes="(max-width: 768px) 100vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent" />
              <div className="relative">
                <h3 className="font-display text-lg font-semibold text-white">{city.name}</h3>
                <p className="text-xs text-white/70">{city.count} apartments</p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
                  Explore <ArrowUpRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
