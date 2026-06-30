import { PageHeader } from "@/components/ui/PageHeader";
import { ClaimsSection } from "@/components/sections/ClaimsSection";

export default function ClaimsPage() {
  return (
    <div className="pt-0">
      <PageHeader 
        title="Claims Process"
        subtitle="A seamless and hassle-free claim settlement process."
      />
      <div className="-mt-20 relative z-20 bg-background rounded-t-[3rem] overflow-hidden">
        <ClaimsSection />
      </div>
    </div>
  );
}
