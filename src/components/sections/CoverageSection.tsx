"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { CheckCircle2, HeartPulse, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const CoverageCard = ({
  title,
  subtitle,
  icon: Icon,
  coverAmount,
  features,
  highlighted = false,
}: {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  coverAmount: string;
  features: string[];
  highlighted?: boolean;
}) => (
  <motion.div
    whileHover={{ y: -10 }}
    className={cn(
      "relative overflow-hidden rounded-[2.5rem] p-8 md:p-10 transition-all duration-500 group",
      highlighted
        ? "bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-[0_20px_50px_-12px_rgba(31,93,170,0.5)] scale-100 md:scale-105 z-10"
        : "bg-card/80 backdrop-blur-xl text-card-foreground shadow-2xl border border-white/20 dark:border-white/10"
    )}
  >
    {/* Decorative background circle */}
    <div className={cn(
      "absolute -top-20 -right-20 w-64 h-64 rounded-full mix-blend-overlay transition-transform duration-700 group-hover:scale-150",
      highlighted ? "bg-white/20" : "bg-primary/5"
    )} />
    
    {highlighted && (
      <div className="absolute bottom-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className="h-48 w-48" />
      </div>
    )}
    
    <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8 relative z-10">
      <div className={cn(
        "p-4 rounded-3xl inline-flex shadow-inner",
        highlighted ? "bg-white/20 backdrop-blur-md" : "bg-primary/10 text-primary"
      )}>
        <Icon className="h-10 w-10" />
      </div>
      <div>
        <h3 className="text-3xl font-heading font-bold">{title}</h3>
        <p className={cn("text-base font-medium mt-1", highlighted ? "text-primary-foreground/90" : "text-primary")}>
          {subtitle}
        </p>
      </div>
    </div>

    <div className="mb-10 relative z-10">
      <p className={cn("text-sm font-semibold uppercase tracking-wider mb-2", highlighted ? "text-primary-foreground/80" : "text-muted-foreground")}>
        Maximum Cover
      </p>
      <div className="flex items-baseline gap-2">
        <p className="text-6xl font-heading font-extrabold tracking-tight">
          {coverAmount}
        </p>
      </div>
    </div>

    <ul className="space-y-5 relative z-10">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start gap-4">
          <CheckCircle2 className={cn(
            "h-6 w-6 shrink-0 mt-0.5",
            highlighted ? "text-accent" : "text-primary"
          )} />
          <span className={cn(
            "text-lg",
            highlighted ? "text-primary-foreground/90 font-medium" : "text-muted-foreground"
          )}>
            {feature}
          </span>
        </li>
      ))}
    </ul>
  </motion.div>
);

export function CoverageSection() {
  return (
    <section id="coverage" className="py-24 lg:py-32 bg-accent/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6">
            What is Covered?
          </h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive financial protection tailored for Divyang students, BPL children, and their parents.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto items-center">
          <AnimatedSection direction="right" delay={0.1}>
            <CoverageCard
              title="For Students"
              subtitle="PwDs & BPL Children (3-30 Years)"
              icon={HeartPulse}
              coverAmount="₹1,00,000"
              features={[
                "Accidental Death Cover",
                "Permanent Total Disability",
                "Dismemberment Cover",
                "Accidental Hospitalization (In-Patient) up to ₹50,000",
              ]}
              highlighted={false}
            />
          </AnimatedSection>

          <AnimatedSection direction="left" delay={0.2}>
            <CoverageCard
              title="For Parents"
              subtitle="Earning members of the family"
              icon={ShieldAlert}
              coverAmount="₹2,00,000"
              features={[
                "Accidental Death Cover",
                "Permanent Total Disability",
                "Dismemberment Cover",
                "Higher life cover for family security",
              ]}
              highlighted={true}
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
