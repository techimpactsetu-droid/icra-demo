"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground">
            Have questions about the Divya Suraksha Scheme? Our team is here to help you.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <AnimatedSection direction="right">
            <div className="bg-card border border-border p-8 rounded-3xl shadow-sm h-full">
              <h3 className="text-2xl font-heading font-semibold mb-6 text-foreground">Send us a message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  Send Message <Send className="h-5 w-5" />
                </button>
              </form>
            </div>
          </AnimatedSection>

          {/* Contact Info & Map */}
          <AnimatedSection direction="left">
            <div className="space-y-8 h-full flex flex-col">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-card border border-border p-6 rounded-2xl flex items-start gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-full shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Tata AIG Claim Helpline</h4>
                    <p className="text-muted-foreground text-sm">Toll-Free: 022 6489 8282</p>
                  </div>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl flex items-start gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-full shrink-0">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Email Support</h4>
                    <p className="text-muted-foreground text-sm">support@icra.in</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border p-6 rounded-2xl flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">ICRA Headquarters</h4>
                  <p className="text-muted-foreground text-sm">123 Accessibility Road, New Delhi, India 110001</p>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="flex-grow min-h-[250px] bg-muted rounded-2xl overflow-hidden border border-border relative">
                 <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.54004944985!2d77.04417129598218!3d28.527252737633215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1709829910408!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-multiply dark:mix-blend-screen dark:invert"
                ></iframe>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
