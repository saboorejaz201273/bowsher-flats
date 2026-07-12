import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bowsher Flats | Find Your Perfect Apartment in Bosher",
    template: "%s | Bowsher Flats",
  },
  description:
    "Browse verified apartments for rent in Bosher, Muscat with transparent pricing, premium amenities, and secure online booking.",
  keywords: ["apartment rental", "Bosher apartments", "Muscat rentals", "Oman apartments"],
  openGraph: {
    title: "Bowsher Flats | Find Your Perfect Apartment in Bosher",
    description:
      "Browse verified apartments for rent in Bosher, Muscat with transparent pricing, premium amenities, and secure online booking.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingButtons />
        </ThemeProvider>
      </body>
    </html>
  );
}
