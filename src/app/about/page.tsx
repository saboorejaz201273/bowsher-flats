import Image from "next/image";
import { Target, Eye, Users } from "lucide-react";
import { Container, SectionHeading } from "@/components/shared/Container";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";

export const metadata = {
  title: "About Us",
  description: "Domus is on a mission to make apartment renting transparent, verified, and fast.",
};

const stats = [
  { value: 12000, suffix: "+", label: "Happy tenants" },
  { value: 890, suffix: "+", label: "Verified apartments" },
  { value: 5, suffix: "", label: "Emirates covered" },
  { value: 24, suffix: "/7", label: "Customer support" },
];

const team = [
  { name: "Layla Haddad", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
  { name: "Omar Farsi", role: "Head of Property Operations", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80" },
  { name: "Nadia Reyes", role: "Head of Customer Experience", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
  { name: "Faisal Rahman", role: "Head of Technology", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" },
];

export default function AboutPage() {
  return (
    <div className="pb-20 pt-28 sm:pt-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Our story</span>
            <h1 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              We built the rental experience we wished existed
            </h1>
            <p className="mt-4 leading-relaxed text-muted">
              Domus started in 2019 after our founder spent three months chasing agents who wouldn&apos;t answer
              calls, viewing photos that didn&apos;t match reality, and signing a lease with fees nobody
              mentioned upfront. We set out to fix that — one verified listing at a time.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Today, thousands of renters across the UAE use Domus to compare, tour, and book apartments
              without the guesswork, backed by a support team that actually picks up the phone.
            </p>
          </div>
          <div className="relative h-80 overflow-hidden rounded-3xl sm:h-96">
            <Image
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80"
              alt="Domus team reviewing an apartment listing"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <Target className="text-primary" size={24} />
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">Our Mission</h3>
            <p className="mt-2 text-sm text-muted">
              Make renting an apartment as transparent and predictable as buying anything else online.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <Eye className="text-primary" size={24} />
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">Our Vision</h3>
            <p className="mt-2 text-sm text-muted">
              A rental market where every listing is verified and every tenant feels informed before they sign.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6 sm:col-span-2 lg:col-span-1">
            <Users className="text-primary" size={24} />
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">Our People</h3>
            <p className="mt-2 text-sm text-muted">
              A small, hands-on team of property specialists, engineers, and support agents.
            </p>
          </div>
        </div>

        <div className="mt-20 rounded-3xl bg-secondary px-8 py-14 sm:px-16">
          <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-white/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <SectionHeading eyebrow="Meet the people" title="Our Team" align="center" />
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <p className="mt-3 font-display text-sm font-semibold text-foreground">{member.name}</p>
                <p className="text-xs text-muted">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
