"use client";

import { Boxes, ChevronLeft, ChevronRight, Factory, Settings, Stamp } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { fadeOnly, fadeUp } from "@/components/motion/variants";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { services, type ServiceIcon } from "@/data/services";

const icons: Record<ServiceIcon, typeof Settings> = {
  settings: Settings,
  factory: Factory,
  download: Stamp,
  boxes: Boxes,
};

function useMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return mobile;
}

export function ServicesSection() {
  const [index, setIndex] = useState(0);
  const mobile = useMobile();
  const reduceMotion = useReducedMotion();
  const maxIndex = mobile ? services.length - 1 : services.length - 2;
  const width = mobile ? 100 : 50;

  useEffect(() => setIndex((value) => Math.min(value, maxIndex)), [maxIndex]);

  return (
    <section className="services-section section-shell" id="services" aria-labelledby="services-title">
      <div className="services-intro">
        <Reveal>
          <Eyebrow>Our Services</Eyebrow>
          <h2 id="services-title">Comprehensive<br />Manufacturing<br />Services</h2>
        </Reveal>
        <div className="carousel-controls">
          <button type="button" onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0} aria-label="Previous services"><ChevronLeft /></button>
          <button type="button" onClick={() => setIndex((value) => Math.min(maxIndex, value + 1))} disabled={index === maxIndex} aria-label="Next services"><ChevronRight /></button>
        </div>
      </div>

      <div className="services-viewport">
        <motion.div
          className="services-track"
          animate={{ x: `${-index * width}%` }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }}
          drag={mobile && !reduceMotion ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={(_, info) => {
            if (info.offset.x < -45) setIndex((value) => Math.min(maxIndex, value + 1));
            if (info.offset.x > 45) setIndex((value) => Math.max(0, value - 1));
          }}
        >
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <motion.article className="service-card" key={service.id} variants={reduceMotion ? fadeOnly : fadeUp}>
                <span className="service-icon"><Icon aria-hidden="true" /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
