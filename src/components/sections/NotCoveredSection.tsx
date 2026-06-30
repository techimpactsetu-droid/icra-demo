"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { XCircle, AlertTriangle, Clock, FileX, CalendarOff, Activity } from "lucide-react";

const exclusions = [
  {
    title: "Natural Death",
    description: "Illness, natural death, or pre-existing diseases (non-accidental events).",
    icon: Activity,
  },
  {
    title: "Parents' Medical Expenses",
    description: "OPD/IPD medical expenses for parents - only life cover is provided.",
    icon: AlertTriangle,
  },
  {
    title: "Waiting Period",
    description: "Claims arising during the first 15 days of joining.",
    icon: Clock,
  },
  {
    title: "Invalid Membership",
    description: "Claims without a valid membership card or ICRA register entry.",
    icon: FileX,
  },
  {
    title: "Missing Certificate",
    description: "Claims without a government disability certificate for Divyang beneficiaries.",
    icon: XCircle,
  },
  {
    title: "Backdated Enrollment",
    description: "Mid-term cancellation or backdated enrollment is not allowed.",
    icon: CalendarOff,
  },
];

export function NotCoveredSection() {
  return (
    <section id="not-covered" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
            What is <span className="text-destructive">Not Covered?</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Transparency is our priority. Please review these important conditions and exclusions.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {exclusions.map((item, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-destructive/5 hover:bg-destructive/10 border border-destructive/20 rounded-2xl p-6 transition-colors h-full flex flex-col items-center text-center">
                <div className="bg-background rounded-full p-3 shadow-sm mb-4">
                  <item.icon className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
