import { PageHeader } from "@/components/ui/PageHeader";
import { BenefitsSection } from "@/components/sections/BenefitsSection";

export default function BenefitsPage() {
  return (
    <div className="pt-0">
      <PageHeader 
        title="Key Benefits"
        subtitle="Discover the advantages of the Divya Suraksha Scheme."
      />
      {/* We reuse the BenefitsSection but wrap it to hide its own header if we want, or just let it be. Let's just render it since it's redesigned nicely. */}
      <div className="-mt-32">
        <BenefitsSection />
      </div>
    </div>
  );
}
