"use client";

import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import { HandCoins, LineChart, Shield, Users } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    title: "Affordable Premium",
    description: "Designed specifically to be cost-effective for families below the poverty line.",
    icon: HandCoins,
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Comprehensive Coverage",
    description: "Covers accidental death, permanent disability, and dismemberment.",
    icon: Shield,
    color: "from-indigo-500 to-purple-400",
  },
  {
    title: "Family Security",
    description: "Ensures the family is not left financially stranded in case of an earning member's accident.",
    icon: Users,
    color: "from-emerald-500 to-teal-400",
  },
  {
    title: "Long-Term Impact",
    description: "Supports continuous education and rehabilitation for Divyang students.",
    icon: LineChart,
    color: "from-orange-500 to-yellow-400",
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="py-24 lg:py-32 bg-background relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6">
            Key Benefits
          </h2>
          <p className="text-xl text-muted-foreground">
            Why the ICRA Divya Suraksha Scheme is the right choice for securing your family's future.
          </p>
        </AnimatedSection>

        <AnimatedSection stagger={true} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <AnimatedItem key={index} className="h-full">
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-card text-card-foreground p-8 rounded-3xl shadow-lg border border-border h-full flex flex-col items-start group hover:shadow-2xl hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${benefit.color} opacity-10 rounded-full blur-2xl group-hover:opacity-30 group-hover:scale-150 transition-all duration-500`} />
                
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${benefit.color} text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className="h-8 w-8" />
                </div>
                
                <h3 className="text-2xl font-heading font-bold mb-4 group-hover:text-primary transition-colors">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg flex-grow">
                  {benefit.description}
                </p>
              </motion.div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
