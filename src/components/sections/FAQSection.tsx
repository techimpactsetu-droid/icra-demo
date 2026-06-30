"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Accordion } from "@/components/ui/Accordion";

const faqData = [
  {
    question: "Who is eligible for the ICRA Divya Suraksha Scheme?",
    answer: "The scheme covers Divyang Students (PwDs) aged 3 to 30 years and BPL Children aged 3 to 25 years. Earning parents of these children are also covered under the parent category."
  },
  {
    question: "What documents are needed to enroll?",
    answer: "You need a valid ICRA Membership Card, a government-issued Disability Certificate (for PwDs), age proof, and BPL proof (if applicable)."
  },
  {
    question: "Is there any waiting period for claims?",
    answer: "Yes, there is a 15-day waiting period from the date of joining. Claims arising during this initial 15-day period will not be covered."
  },
  {
    question: "Does the policy cover natural death or illnesses?",
    answer: "No, this is specifically a Group Personal Accident Insurance. It does not cover illness, natural death, or pre-existing diseases."
  },
  {
    question: "How do I claim the accidental hospitalization cover?",
    answer: "Accidental hospitalization (In-Patient) up to ₹50,000 is covered for students. You need to inform ICRA immediately, and submit the hospital bills along with your membership card for settlement by Tata AIG."
  }
];

export function FAQSection() {
  return (
    <section id="faq" className="py-20 lg:py-32 bg-accent/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Have doubts? Find answers to some of the most common questions about the scheme.
          </p>
        </AnimatedSection>

        <AnimatedSection className="max-w-3xl mx-auto" delay={0.2}>
          <Accordion items={faqData} />
        </AnimatedSection>
      </div>
    </section>
  );
}
