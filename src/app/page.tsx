import { Hero } from "@/components/home/Hero";
import { FeaturedApartments } from "@/components/home/FeaturedApartments";
import { Categories } from "@/components/home/Categories";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { PopularLocations } from "@/components/home/PopularLocations";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Amenities } from "@/components/home/Amenities";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogPreview } from "@/components/home/BlogPreview";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedApartments />
      <Categories />
      <WhyChooseUs />
      <PopularLocations />
      <HowItWorks />
      <Amenities />
      <Testimonials />
      <BlogPreview />
      <CTASection />
    </>
  );
}
