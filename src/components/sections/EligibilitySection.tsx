"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { UserCheck, FileBadge, CalendarHeart } from "lucide-react";

export function EligibilitySection() {
  const criteria = [
    {
      title: "Age Requirements",
      description: "PwDs: 3–30 Years | BPL Children: 3–25 Years.",
      icon: CalendarHeart,
    },
    {
      title: "Membership Card",
      description: "Each student and parent must have an active ICRA Divya Suraksha Membership Card.",
      icon: UserCheck,
    },
    {
      title: "Disability Certificate",
      description: "Government-issued disability certificate is required for Divyang beneficiaries.",
      icon: FileBadge,
    },
  ];

  return (
    <section id="eligibility" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2">
            <AnimatedSection direction="left">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
                Important Conditions & Eligibility
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                To ensure the scheme reaches the right beneficiaries, a few simple criteria must be met before enrollment.
              </p>
              
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent hidden">
                 {/* A timeline line can be added here if needed, but we'll use a simpler stacked list with icons for better mobile view */}
              </div>

              <div className="space-y-8">
                {criteria.map((item, index) => (
                  <AnimatedSection key={index} delay={index * 0.1} direction="left">
                    <div className="flex items-start gap-4 p-6 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all">
                      <div className="bg-primary/10 text-primary p-3 rounded-xl shrink-0 mt-1">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-heading font-semibold mb-2 text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>
          </div>
          
          <div className="lg:w-1/2 w-full relative">
            <AnimatedSection direction="right" delay={0.2} className="relative">
              {/* Premium image placeholder - using a styled div to avoid actual placeholder images as per instructions, making it look like a graphic */}
              <div className="aspect-square md:aspect-[4/3] lg:aspect-square bg-gradient-to-br from-primary/20 to-accent/50 rounded-3xl overflow-hidden relative shadow-2xl border border-white/20 backdrop-blur-sm flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10 text-center space-y-6">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-xl mb-4">
                    <UserCheck className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-foreground">Ready to Enroll?</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">Get your ICRA Divya Suraksha Membership Card today and secure your family's future.</p>
                  <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium shadow-md hover:bg-primary/90 transition-colors">
                    Enroll Now
                  </button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
