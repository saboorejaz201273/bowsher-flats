import Link from "next/link";
import { Building2, Home, HeadphonesIcon, Truck, Briefcase, ClipboardList, ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/shared/Container";

export const metadata = {
  title: "Services",
  description: "Apartment rental, property management, tenant support, and corporate housing services.",
};

const services = [
  {
    icon: Home,
    title: "Apartment Rental",
    description: "End-to-end help finding, comparing, and booking your next apartment, at no extra cost to tenants.",
  },
  {
    icon: Building2,
    title: "Property Management",
    description: "Full-service management for owners — listing, tenant screening, maintenance, and rent collection.",
  },
  {
    icon: HeadphonesIcon,
    title: "Tenant Support",
    description: "A dedicated support line for maintenance requests, lease questions, and renewal negotiations.",
  },
  {
    icon: Truck,
    title: "Relocation Services",
    description: "Moving coordination, utility setup, and neighborhood orientation for tenants relocating to the UAE.",
  },
  {
    icon: Briefcase,
    title: "Corporate Housing",
    description: "Furnished, flexible-term apartments for teams and business travelers, billed centrally.",
  },
  {
    icon: ClipboardList,
    title: "Consultation",
    description: "One-on-one sessions with a rental specialist to plan budget, location, and timing.",
  },
];

export default function ServicesPage() {
  return (
    <div className="pb-20 pt-28 sm:pt-32">
      <Container>
        <SectionHeading
          eyebrow="What we offer"
          title="Services Built Around Renters and Owners"
          description="Whether you're searching for a home or managing a portfolio, Domus handles the details."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon size={22} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-secondary px-8 py-12 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-xl font-semibold text-white">Not sure which service fits?</h3>
            <p className="mt-2 text-white/70">Talk to a specialist and we'll point you in the right direction.</p>
          </div>
          <Link
            href="/contact"
            className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </div>
  );
}
