"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none" | "scale";
  stagger?: boolean;
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = "up",
  stagger = false,
}: AnimatedSectionProps) {
  const directions = {
    up: { y: 50, x: 0, opacity: 0, scale: 1 },
    down: { y: -50, x: 0, opacity: 0, scale: 1 },
    left: { x: 50, y: 0, opacity: 0, scale: 1 },
    right: { x: -50, y: 0, opacity: 0, scale: 1 },
    none: { x: 0, y: 0, opacity: 0, scale: 1 },
    scale: { x: 0, y: 0, opacity: 0, scale: 0.8 },
  };

  const containerVariants = {
    hidden: directions[direction],
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100,
        delay: delay,
        staggerChildren: stagger ? 0.2 : 0,
        delayChildren: delay + 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, damping: 20, stiffness: 100 },
    },
  };

  if (stagger) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className={cn(className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export const AnimatedItem = ({ children, className }: { children: ReactNode; className?: string }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, damping: 20, stiffness: 100 } }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
