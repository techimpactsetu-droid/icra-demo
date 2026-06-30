import { PageHeader } from "@/components/ui/PageHeader";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { ShieldCheck, Target, Award } from "lucide-react";

export default function SchemePage() {
  return (
    <div className="pt-0">
      <PageHeader 
        title="The Insurance Scheme"
        subtitle="A detailed look at the ICRA Divya Suraksha Scheme"
      />
      
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <AnimatedSection stagger={true} className="space-y-12">
            
            <AnimatedItem>
              <div className="group relative overflow-hidden rounded-[2.5rem] p-10 bg-card border border-border shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                <div className="relative z-10">
                  <h2 className="text-3xl font-heading font-bold mb-6 flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary"><Target className="h-8 w-8" /></div>
                    Scheme Overview
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    The ICRA Divya Suraksha Scheme is a Group Personal Accident Insurance policy designed exclusively for Divyang students and children from Below Poverty Line (BPL) families. Recognizing the unique vulnerabilities faced by these groups, ICRA has partnered with Tata AIG General Insurance Company—an IRDAI-approved insurer—to offer a robust safety net.
                  </p>
                </div>
              </div>
            </AnimatedItem>

            <AnimatedItem>
              <div className="group relative overflow-hidden rounded-[2.5rem] p-10 bg-card border border-border shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors" />
                <div className="relative z-10">
                  <h2 className="text-3xl font-heading font-bold mb-6 flex items-center gap-4">
                    <div className="p-3 bg-secondary/10 rounded-2xl text-secondary"><ShieldCheck className="h-8 w-8" /></div>
                    Why Group Personal Accident Insurance?
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Accidents are unpredictable and can lead to severe financial strain, especially for families already facing economic challenges. This group policy ensures that a large number of beneficiaries can be covered at an affordable cost, providing substantial benefits like Accidental Death Cover, Permanent Disability Cover, and Hospitalization Support.
                  </p>
                </div>
              </div>
            </AnimatedItem>

            <AnimatedItem>
              <div className="group relative overflow-hidden rounded-[2.5rem] p-10 bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <div className="relative z-10">
                  <h2 className="text-3xl font-heading font-bold mb-6 flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-2xl text-white"><Award className="h-8 w-8" /></div>
                    The Tata AIG Partnership
                  </h2>
                  <p className="text-lg text-primary-foreground/90 leading-relaxed mb-8">
                    We chose Tata AIG General Insurance as our partner due to their extensive network, transparent claim settlement process, and commitment to social responsibility. Tata AIG guarantees a simplified claim process specifically tailored for our beneficiaries.
                  </p>
                  
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
                    <h3 className="text-xl font-heading font-bold mb-4">Policy Snapshot</h3>
                    <ul className="space-y-3">
                      <li className="flex justify-between border-b border-white/10 pb-2">
                        <span className="opacity-80">Proposer</span>
                        <strong className="font-semibold">ICRA</strong>
                      </li>
                      <li className="flex justify-between border-b border-white/10 pb-2">
                        <span className="opacity-80">Insurer</span>
                        <strong className="font-semibold">Tata AIG General Insurance</strong>
                      </li>
                      <li className="flex justify-between">
                        <span className="opacity-80">Product Type</span>
                        <strong className="font-semibold">Group Personal Accident</strong>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedItem>

          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
