import { PageHeader } from "@/components/ui/PageHeader";
import { FAQSection } from "@/components/sections/FAQSection";

export default function FAQPage() {
  return (
    <div className="pt-0">
      <PageHeader 
        title="Frequently Asked Questions"
        subtitle="Find answers to common queries regarding the scheme."
      />
      <div className="-mt-20 relative z-20 bg-background rounded-t-[3rem] overflow-hidden">
        <FAQSection />
      </div>
    </div>
  );
}
