import { Hero } from "@/components/home/hero";
import { TrustBadges } from "@/components/home/trust-badges";
import { ServicesGrid } from "@/components/home/services-grid";
import { SavingsTeaser } from "@/components/home/savings-teaser";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Testimonials } from "@/components/home/testimonials";
import { ContactCta } from "@/components/home/contact-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <ServicesGrid />
      <SavingsTeaser />
      <WhyChooseUs />
      <Testimonials />
      <ContactCta />
    </>
  );
}
