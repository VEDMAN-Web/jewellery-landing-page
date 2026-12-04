import type { Metadata } from "next";
import { BlogTeaser } from "@/components/BlogTeaser";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { Packages } from "@/components/Packages";
import { PortfolioCarousel } from "@/components/PortfolioCarousel";
import { Problem } from "@/components/Problem";
import { Reviews } from "@/components/Reviews";
import { Shell } from "@/components/Shell";
import { WhyUs } from "@/components/WhyUs";
import { faqLd, professionalServiceLd, serviceLd } from "@/lib/jsonld";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <Shell home>
      <Hero />
      <PortfolioCarousel />
      <Packages />
      <Problem />
      <HowItWorks />
      <WhyUs />
      <Reviews />
      <Faq />
      <BlogTeaser />
      <FinalCta />
      <JsonLd data={professionalServiceLd} />
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd} />
    </Shell>
  );
}
