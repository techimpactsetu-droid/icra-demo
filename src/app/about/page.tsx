import { PageHeader } from "@/components/ui/PageHeader";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { ShieldCheck, Heart, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-0">
      <PageHeader 
        title="About ICRA"
        subtitle="Inclusive Counselors & Rehabilitation Association"
      />
      
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <AnimatedSection stagger={true} className="space-y-16">
            
            <AnimatedItem>
              <div className="bg-card text-card-foreground p-10 rounded-[2.5rem] shadow-xl border border-border flex flex-col md:flex-row gap-10 items-center">
                <div className="p-6 rounded-3xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-16 w-16" />
                </div>
                <div>
                  <h2 className="text-3xl font-heading font-bold mb-4">Our Mission</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    The Inclusive Counselors & Rehabilitation Association (ICRA) is dedicated to empowering marginalized communities, specifically focusing on Divyangjan (Persons with Disabilities) and families Below Poverty Line (BPL). Our core mission is to bring these vulnerable groups into the mainstream by providing them with the necessary resources, financial security, and dignity they deserve.
                  </p>
                </div>
              </div>
            </AnimatedItem>

            <AnimatedItem>
              <div className="bg-gradient-to-br from-primary to-secondary text-primary-foreground p-10 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row gap-10 items-center">
                <div className="p-6 rounded-3xl bg-white/20 text-white">
                  <Heart className="h-16 w-16" />
                </div>
                <div>
                  <h2 className="text-3xl font-heading font-bold mb-4">Our Vision</h2>
                  <p className="text-lg text-primary-foreground/90 leading-relaxed">
                    We envision a society where disability or financial status does not limit an individual's potential. Through strategic partnerships, comprehensive support programs, and dedicated initiatives like the Divya Suraksha Scheme, we aim to build an inclusive world that celebrates diversity and ensures equitable opportunities for all.
                  </p>
                </div>
              </div>
            </AnimatedItem>

            <AnimatedItem>
              <div className="bg-accent/30 p-10 rounded-[2.5rem] flex flex-col md:flex-row gap-10 items-center border border-border">
                <div className="p-6 rounded-3xl bg-background text-primary shadow-sm">
                  <Users className="h-16 w-16" />
                </div>
                <div>
                  <h2 className="text-3xl font-heading font-bold mb-4">What We Do</h2>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg text-muted-foreground">
                    <li className="flex gap-3"><span className="text-primary font-bold">✓</span> Provide counseling and rehabilitation services for PwDs.</li>
                    <li className="flex gap-3"><span className="text-primary font-bold">✓</span> Design and implement financial security schemes.</li>
                    <li className="flex gap-3"><span className="text-primary font-bold">✓</span> Advocate for inclusive policies and accessibility.</li>
                    <li className="flex gap-3"><span className="text-primary font-bold">✓</span> Facilitate skill development and employment.</li>
                  </ul>
                </div>
              </div>
            </AnimatedItem>
            
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
