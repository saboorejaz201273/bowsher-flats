import { Container } from "@/components/shared/Container";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="pb-20 pt-28 sm:pt-32">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-foreground">Privacy Policy</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
          <p>
            Domus collects only the information needed to help you search, book, and manage apartment
            rentals — including contact details, saved listings, and booking history.
          </p>
          <p>
            We never sell personal data to third parties. Information is shared with property owners
            or agents only when you request a viewing, application, or booking.
          </p>
          <p>
            You can request a copy of your data or ask us to delete your account at any time by
            contacting hello@domus.com.
          </p>
        </div>
      </Container>
    </div>
  );
}
