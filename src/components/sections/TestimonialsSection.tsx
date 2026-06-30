"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Parent of Beneficiary",
    content: "The ICRA Divya Suraksha Scheme has given our family immense peace of mind. Knowing my child is covered in case of accidents removes a huge burden.",
    initials: "RK",
  },
  {
    name: "Sunita Devi",
    role: "Nodal Officer",
    content: "The enrollment process was incredibly smooth. Tata AIG and ICRA have created a product that truly respects the dignity of Divyang students.",
    initials: "SD",
  },
  {
    name: "Amit Sharma",
    role: "Beneficiary Student",
    content: "Having this membership card makes me feel secure and valued. The higher life cover for parents is a very thoughtful addition.",
    initials: "AS",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Voices of Trust
          </h2>
          <p className="text-lg text-muted-foreground">
            Hear from our beneficiaries and partners about the impact of the Divya Suraksha Scheme.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-card border border-border p-8 rounded-3xl h-full shadow-sm hover:shadow-md transition-shadow relative">
                <Quote className="absolute top-6 right-8 h-10 w-10 text-primary/10" />
                <div className="mb-6">
                  <div className="flex gap-1 text-primary mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-foreground italic relative z-10 leading-relaxed">"{testimonial.content}"</p>
                </div>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-lg shrink-0">
                    {testimonial.initials}
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
