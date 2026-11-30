import type { Metadata } from "next";
import { BrandStory } from "@/components/home/BrandStory";
import { CategorySection } from "@/components/home/CategorySection";
import { ContactCta } from "@/components/home/ContactCta";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline} Pooja Kits & Essentials` },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedProducts />
      <BrandStory />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <ContactCta />
    </>
  );
}
