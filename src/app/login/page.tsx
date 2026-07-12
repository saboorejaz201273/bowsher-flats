import { Container } from "@/components/shared/Container";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata = {
  title: "Log In or Sign Up",
  description: "Access your Domus account to save apartments, manage bookings, and message agents.",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center pb-20 pt-32">
      <Container>
        <AuthForm />
      </Container>
    </div>
  );
}
