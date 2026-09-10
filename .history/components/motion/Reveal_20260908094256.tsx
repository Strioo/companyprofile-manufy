"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { fadeOnly, fadeUp, staggerContainer } from "./variants";

type RevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
  delay?: number;
} & Omit<ComponentPropsWithoutRef<typeof motion.div>, "children" | "className">;

export function Reveal({
  children,
  className,
  stagger = false,
  delay = 0,
  ...props
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const base = reduceMotion ? fadeOnly : stagger ? staggerContainer : fadeUp;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={base}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
