import Link from "next/link";
import Image from "next/image";
import { Container, SectionHeading } from "@/components/shared/Container";
import { categories } from "@/data/content";

export function Categories() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Browse by category"
          title="Apartment Categories"
          description="Whatever stage of life you're renting for, there's a category built around it."
          align="center"
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.type}
              href={`/apartments?type=${encodeURIComponent(cat.type)}`}
              className="group relative h-40 overflow-hidden rounded-2xl"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/10 to-transparent" />
              <span className="absolute bottom-3 left-4 font-display text-sm font-semibold text-white sm:text-base">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
