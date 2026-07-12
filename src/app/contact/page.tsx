import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact Us",
  description: "Reach the Domus team by phone, email, WhatsApp, or our office in Downtown Dubai.",
};

const details = [
  { icon: Phone, label: "Phone", value: "+971 4 555 0182" },
  { icon: Mail, label: "Email", value: "hello@domus.com" },
  { icon: MapPin, label: "Office", value: "Downtown, Dubai, UAE" },
  { icon: Clock, label: "Working Hours", value: "Sun–Thu, 9:00 AM – 7:00 PM" },
];

export default function ContactPage() {
  return (
    <div className="pb-20 pt-28 sm:pt-32">
      <Container>
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Get in touch</span>
          <h1 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">Contact Us</h1>
          <p className="mt-4 text-muted">
            Questions about a listing, a booking, or becoming a partner agent? Send a message or reach us directly.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {details.map((d) => (
                <div key={d.label} className="rounded-2xl border border-border bg-surface p-5">
                  <d.icon className="text-primary" size={20} />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">{d.label}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{d.value}</p>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/97145550182"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>

            <div className="h-56 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Domus office location"
                className="h-full w-full"
                loading="lazy"
                src="https://maps.google.com/maps?q=Downtown%20Dubai%2C%20UAE&output=embed"
              />
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </div>
  );
}
