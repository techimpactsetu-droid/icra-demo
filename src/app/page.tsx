import { HeroSection } from "@/components/sections/HeroSection";
import { CoverageSection } from "@/components/sections/CoverageSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { EligibilitySection } from "@/components/sections/EligibilitySection";
import { ClaimsSection } from "@/components/sections/ClaimsSection";
import { NotCoveredSection } from "@/components/sections/NotCoveredSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CoverageSection />
      <BenefitsSection />
      <EligibilitySection />
      <ClaimsSection />
      <NotCoveredSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
