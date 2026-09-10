"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { GridLines } from "@/components/ui/GridLines";
import { floatingCard, heroWord, heroWordRight, imageReveal, staggerContainer } from "@/components/motion/variants";

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const safe = (variants: typeof heroWord) => reduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : variants;

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <GridLines columns={8} />
      <div className="hero-copy">
        <p>High-quality, cost-effective manufacturing solutions for industries worldwide.</p>
        <Button href="#contact">Get in touch</Button>
      </div>
      <motion.div className="hero-heading" initial="hidden" animate="visible" variants={staggerContainer}>
        <h1 id="hero-title">
          <motion.span variants={safe(heroWord)}>Crafting</motion.span>
          <motion.span className="muted-word" variants={safe(heroWordRight)}>Tomorrow</motion.span>
        </h1>
        <motion.span
          className="diagonal-badge hero-badge"
          initial={{ opacity: 0, rotate: reduceMotion ? 0 : -18 }}
          animate={{ opacity: 1, rotate: reduceMotion ? 0 : -10 }}
          transition={{ delay: 0.5, duration: 0.55 }}
        >Manufy</motion.span>
      </motion.div>
      <p className="hero-kicker">Worldwide Industry<br />Solutions</p>

      <motion.div className="hero-media" initial="hidden" animate="visible" variants={reduceMotion ? safe(heroWord) : imageReveal}>
        <div className="image-zoom">
          <Image
            src="/images/manufy/hero-image-hd.jpg"
            alt="Manufacturing engineers reviewing a production plan on a factory floor"
            fill
            loading="eager"
            fetchPriority="high"
            unoptimized
            sizes="(max-width: 768px) 100vw, 1440px"
          />
        </div>
        <motion.div className="process-card" variants={reduceMotion ? safe(heroWord) : floatingCard}>
          <strong>Advanced CAD and rapid prototyping for optimal results</strong>
          <a href="#process">
            <span>Learn More About Our Process</span>
            <span className="square-arrow" aria-hidden="true"><ArrowRight size={18} /></span>
          </a>
        </motion.div>
        <nav className="process-tabs" id="process" aria-label="Manufacturing process">
          <a href="#services">01</a>
          <a className="active" href="#services">02 <span>Design &amp; Prototyping</span></a>
          <a href="#services">03</a>
          <a href="#services">04</a>
        </nav>
      </motion.div>
    </section>
  );
}
