import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bed, Bath, Ruler, Star, School, Cross, ShoppingBag, CheckCircle2 } from "lucide-react";
import { apartments, getApartmentById } from "@/data/apartments";
import { Container } from "@/components/shared/Container";
import { PropertyGallery } from "@/components/apartments/PropertyGallery";
import { ActionButtons } from "@/components/apartments/ActionButtons";
import { AvailabilityCalendar } from "@/components/apartments/AvailabilityCalendar";
import { BookVisitForm } from "@/components/apartments/BookVisitForm";
import { formatCurrency } from "@/lib/utils";

export function generateStaticParams() {
  return apartments.map((a) => ({ id: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const apartment = getApartmentById(id);
  if (!apartment) return {};
  return {
    title: apartment.name,
    description: apartment.description,
  };
}

const nearby = {
  schools: ["Dubai British School — 1.2 km", "GEMS Wellington Academy — 2.1 km"],
  hospitals: ["Mediclinic City Hospital — 1.8 km", "American Hospital Dubai — 3.4 km"],
  shopping: ["The Dubai Mall — 2.5 km", "City Walk — 3.1 km"],
};

const specifications = [
  { label: "Property Type", key: "type" as const },
  { label: "Furnishing", value: "Available furnished or unfurnished" },
  { label: "Floor", value: "Mid to high floor available" },
  { label: "Parking", value: "1–2 dedicated spaces" },
  { label: "Pets", value: "Case-by-case, ask your agent" },
];

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const apartment = getApartmentById(id);
  if (!apartment) notFound();

  const mapQuery = encodeURIComponent(`${apartment.location}, ${apartment.city}, UAE`);

  return (
    <div className="pb-20 pt-28 sm:pt-32">
      <Container>
        <nav className="mb-6 text-sm text-muted">
          <span>Apartments</span> <span className="mx-1">/</span>{" "}
          <span className="text-foreground">{apartment.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <PropertyGallery images={apartment.gallery} name={apartment.name} />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {apartment.type}
                </span>
                <h1 className="mt-3 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                  {apartment.name}
                </h1>
                <p className="mt-1 text-muted">{apartment.location}, {apartment.city}</p>
              </div>
              <div className="flex items-center gap-1 text-sm font-semibold text-foreground">
                <Star size={16} className="fill-accent text-accent" />
                {apartment.rating} <span className="font-normal text-muted">({apartment.reviews} reviews)</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-6 rounded-2xl border border-border bg-surface p-5 text-sm text-foreground">
              <span className="flex items-center gap-2"><Bed size={16} className="text-primary" /> {apartment.bedrooms === 0 ? "Studio" : `${apartment.bedrooms} Bedrooms`}</span>
              <span className="flex items-center gap-2"><Bath size={16} className="text-primary" /> {apartment.bathrooms} Bathrooms</span>
              <span className="flex items-center gap-2"><Ruler size={16} className="text-primary" /> {apartment.area} sqft</span>
              <span className={`flex items-center gap-2 font-semibold ${apartment.available ? "text-accent" : "text-muted"}`}>
                <CheckCircle2 size={16} /> {apartment.available ? "Available now" : "Currently unavailable"}
              </span>
            </div>

            <section className="mt-8">
              <h2 className="font-display text-lg font-semibold text-foreground">Description</h2>
              <p className="mt-3 leading-relaxed text-muted">{apartment.description}</p>
            </section>

            <section className="mt-8">
              <h2 className="font-display text-lg font-semibold text-foreground">Amenities</h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {apartment.amenities.map((a) => (
                  <span key={a} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle2 size={15} className="text-accent" /> {a}
                  </span>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="font-display text-lg font-semibold text-foreground">Property Specifications</h2>
              <div className="mt-3 divide-y divide-border rounded-2xl border border-border">
                {specifications.map((s) => (
                  <div key={s.label} className="flex items-center justify-between px-5 py-3 text-sm">
                    <span className="text-muted">{s.label}</span>
                    <span className="font-medium text-foreground">
                      {s.key ? apartment[s.key] : s.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="font-display text-lg font-semibold text-foreground">Floor Plan</h2>
              <div className="mt-3 flex items-center justify-between rounded-2xl border border-dashed border-border p-6 text-sm text-muted">
                <span>Detailed floor plan available on request from your agent.</span>
                <span className="shrink-0 font-semibold text-primary">Request PDF</span>
              </div>
            </section>

            <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <NearbyList icon={School} title="Nearby Schools" items={nearby.schools} />
              <NearbyList icon={Cross} title="Nearby Hospitals" items={nearby.hospitals} />
              <NearbyList icon={ShoppingBag} title="Shopping Centers" items={nearby.shopping} />
            </section>

            <section className="mt-8">
              <h2 className="font-display text-lg font-semibold text-foreground">Location</h2>
              <div className="mt-3 h-72 overflow-hidden rounded-2xl border border-border">
                <iframe
                  title="Property location map"
                  className="h-full w-full"
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
                />
              </div>
            </section>
          </div>

          <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-semibold text-primary">
                  {formatCurrency(apartment.rent)}
                </span>
                <span className="text-sm text-muted">/month</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                Security deposit: {formatCurrency(apartment.deposit)}
              </p>
              <div className="mt-5">
                <ActionButtons name={apartment.name} />
              </div>
            </div>

            <BookVisitForm />
            <AvailabilityCalendar apartmentId={apartment.id} />
          </div>
        </div>
      </Container>
    </div>
  );
}

function NearbyList({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof School;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
        <Icon size={16} className="text-primary" /> {title}
      </h3>
      <ul className="mt-3 space-y-2 text-sm text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
