"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight, Download, ShieldCheck, HeartPulse, ShieldAlert } from "lucide-react";
import { useRef } from "react";

export function HeroSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={targetRef} className="relative overflow-hidden min-h-screen flex items-center pt-24 pb-20 lg:pt-32 lg:pb-32 bg-background">
      {/* Complex Animated Background Mesh */}
      <div className="absolute inset-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] rounded-full mix-blend-multiply filter blur-[100px] bg-primary/20 opacity-50 dark:opacity-20"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full mix-blend-multiply filter blur-[120px] bg-secondary/20 opacity-50 dark:opacity-20"
        />
        <motion.div
          animate={{ y: [0, -50, 0], x: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] rounded-full mix-blend-multiply filter blur-[80px] bg-accent/40 opacity-50 dark:opacity-10"
        />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] dark:opacity-[0.05] mix-blend-overlay"></div>
      </div>

      <motion.div style={{ opacity }} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Content Area */}
          <div className="lg:w-3/5 text-center lg:text-left pt-10 lg:pt-0">
            <AnimatedSection direction="up" delay={0.1}>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 text-primary font-medium text-sm mb-8 shadow-[0_0_15px_rgba(31,93,170,0.2)] border border-primary/20 backdrop-blur-md"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>In Partnership with TATA AIG General Insurance</span>
              </motion.div>
            </AnimatedSection>
            
            <AnimatedSection direction="up" delay={0.2}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-extrabold tracking-tight text-foreground mb-6 leading-[1.1]">
                ICRA <br className="hidden md:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Divya Suraksha
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.3}>
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Empowering Divyang Students, BPL Children, and their Parents with a premium Group Personal Accident Insurance.
              </p>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.4}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-[0_10px_30px_rgba(31,93,170,0.3)] hover:shadow-[0_15px_40px_rgba(31,93,170,0.4)] hover:-translate-y-1 flex items-center justify-center gap-2 relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center gap-2">Apply Now <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" /></span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                </Link>
                <a
                  href="/brochure.pdf"
                  target="_blank"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-background/50 backdrop-blur-sm border-2 border-primary/30 text-primary font-semibold text-lg hover:bg-primary/10 transition-all flex items-center justify-center gap-2"
                >
                  <Download className="h-5 w-5" /> Download Brochure
                </a>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Floating Cards Area */}
          <div className="lg:w-2/5 hidden lg:flex relative h-[600px] items-center justify-center w-full perspective-[1000px]">
            <motion.div style={{ y: y1 }} className="absolute z-20 left-0 top-1/4">
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.05, rotateY: 10, rotateX: -10 }}
                className="bg-card/80 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl rounded-3xl p-6 w-72 transform rotate-[-5deg] hover:z-30 transition-all"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-primary">
                  <HeartPulse className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-1">Students</h3>
                <p className="text-muted-foreground text-sm mb-4">PwDs & BPL Children</p>
                <div className="text-3xl font-bold text-primary mb-2">₹1,00,000</div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Accidental Cover</div>
              </motion.div>
            </motion.div>

            <motion.div style={{ y: y2 }} className="absolute z-10 right-0 top-1/3 mt-16">
              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                whileHover={{ scale: 1.05, rotateY: -10, rotateX: -10 }}
                className="bg-gradient-to-br from-primary to-secondary backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-6 w-72 transform rotate-[5deg] text-primary-foreground hover:z-30 transition-all"
              >
                <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-white">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-1">Parents</h3>
                <p className="text-primary-foreground/80 text-sm mb-4">Earning Members</p>
                <div className="text-3xl font-bold text-white mb-2">₹2,00,000</div>
                <div className="text-xs text-primary-foreground/80 font-medium uppercase tracking-wider">Accidental Cover</div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
