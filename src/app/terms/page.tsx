import { Container } from "@/components/shared/Container";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="pb-20 pt-28 sm:pt-32">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-foreground">Terms of Service</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
          <p>
            By using Domus, you agree to provide accurate information when booking viewings or
            submitting rental applications through the platform.
          </p>
          <p>
            Domus lists verified properties in good faith but is not a party to the lease agreement
            between tenant and owner. Always review lease terms directly with your agent before signing.
          </p>
          <p>
            Misuse of the platform, including fraudulent listings or bookings, may result in account
            suspension.
          </p>
        </div>
      </Container>
    </div>
  );
}
