import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

export default function ContactPage() {
  return (
    <div className="pt-0">
      <PageHeader 
        title="Contact Us"
        subtitle="We are here to assist you with your queries and enrollment."
      />
      <div className="-mt-20 relative z-20 bg-background rounded-t-[3rem] overflow-hidden">
        <ContactSection />
      </div>
    </div>
  );
}
