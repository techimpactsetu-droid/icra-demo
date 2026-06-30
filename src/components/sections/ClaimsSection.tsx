"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { IdCard, AlertCircle, PhoneCall, FileSearch, HandCoins } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const steps = [
  {
    title: "Membership",
    description: "Enroll in the ICRA Divya Suraksha Scheme.",
    icon: IdCard,
  },
  {
    title: "Membership Card",
    description: "Receive your official membership card as proof.",
    icon: IdCard,
  },
  {
    title: "Accident Occurs",
    description: "In the unfortunate event of an accident.",
    icon: AlertCircle,
  },
  {
    title: "Inform ICRA",
    description: "Notify your ICRA Centre or Nodal Officer immediately.",
    icon: PhoneCall,
  },
  {
    title: "Document Verification",
    description: "Submit membership card and ICRA records.",
    icon: FileSearch,
  },
  {
    title: "Claim Settlement",
    description: "Processed and settled directly by Tata AIG.",
    icon: HandCoins,
  },
];

export function ClaimsSection() {
  return (
    <section id="claims" className="py-20 lg:py-32 bg-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Simple Claims Process
          </h2>
          <p className="text-lg text-muted-foreground">
            We understand that during emergencies, a complicated claim process is the last thing you need. We've made it as simple as possible.
          </p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line for Desktop Timeline */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2 rounded-full" />
          
          <div className="space-y-8 md:space-y-0 relative">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative md:h-32 group">
                  <AnimatedSection
                    direction={isEven ? "right" : "left"}
                    delay={index * 0.1}
                    className={cn(
                      "md:absolute md:w-[45%] bg-background p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow relative z-10",
                      isEven ? "md:left-0 md:text-right" : "md:right-0 md:text-left"
                    )}
                  >
                    <div className={cn(
                      "flex items-center gap-4 mb-2",
                      isEven ? "md:flex-row-reverse" : "md:flex-row"
                    )}>
                      <div className="bg-primary/10 text-primary p-2.5 rounded-full shrink-0">
                        <step.icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-heading font-bold text-foreground">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </AnimatedSection>
                  
                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background border-4 border-primary z-20 items-center justify-center shadow-sm group-hover:scale-125 transition-transform duration-300">
                    <span className="text-xs font-bold text-primary">{index + 1}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <AnimatedSection className="mt-16 text-center" delay={0.6}>
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-primary/5 border border-primary/20 p-6 rounded-2xl">
            <PhoneCall className="h-8 w-8 text-primary" />
            <div className="text-left">
              <p className="font-semibold text-foreground">Need Immediate Claim Support?</p>
              <p className="text-muted-foreground text-sm">Call Tata AIG Toll-Free: <span className="font-bold text-primary">022 6489 8282</span></p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
