"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { fadeOnly, fadeUp, staggerContainer } from "./variants";

type RevealProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
  stagger?: boolean;
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function Reveal<T extends ElementType = "div">({
  as,
  children,
  className,
  stagger = false,
  delay = 0,
  ...props
}: RevealProps<T>) {
  const reduceMotion = useReducedMotion();
  const Component = motion.create(as ?? "div");
  const base = reduceMotion ? fadeOnly : stagger ? staggerContainer : fadeUp;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={base}
      transition={{ delay }}
      {...props}
    >
      {children}
    </Component>
  );
}
