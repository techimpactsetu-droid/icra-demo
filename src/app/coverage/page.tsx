import { PageHeader } from "@/components/ui/PageHeader";
import { CoverageSection } from "@/components/sections/CoverageSection";
import { NotCoveredSection } from "@/components/sections/NotCoveredSection";

export default function CoveragePage() {
  return (
    <div className="pt-0">
      <PageHeader 
        title="Coverage Details"
        subtitle="Comprehensive breakdown of what is covered and what is excluded."
      />
      <div className="-mt-20 relative z-20 bg-background rounded-t-[3rem] overflow-hidden">
        <CoverageSection />
        <NotCoveredSection />
      </div>
    </div>
  );
}
