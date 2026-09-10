"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { GridLines } from "@/components/ui/GridLines";
import { stories } from "@/data/stories";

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

export function StoriesSection() {
  const [index, setIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const mobile = useMobile();
  const reduceMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const maxIndex = mobile ? stories.length - 1 : 0;
  const safeIndex = Math.min(index, maxIndex);

  useEffect(() => {
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const previous = document.activeElement as HTMLElement | null;
    const trigger = triggerRef.current;
    modalRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalOpen(false);
      if (event.key === "Tab" && modalRef.current) {
        const controls = Array.from(modalRef.current.querySelectorAll<HTMLElement>("button, [href], [tabindex]:not([tabindex='-1'])"));
        if (!controls.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      (previous ?? trigger)?.focus();
    };
  }, [modalOpen]);

  return (
    <section className="stories-section section-shell" aria-labelledby="stories-title">
      <GridLines columns={7} />
      <div className="stories-heading">
        <h2 id="stories-title">Customer<br /><span>Stories</span></h2>
        <span className="diagonal-badge story-badge">Customer</span>
        <p>Exploring the transformative impact of our solutions on customers.</p>
        <div className="carousel-controls story-controls">
          <button type="button" onClick={() => setIndex(Math.max(0, safeIndex - 1))} disabled={safeIndex === 0} aria-label="Previous stories"><ChevronLeft /></button>
          <button type="button" onClick={() => setIndex(Math.min(maxIndex, safeIndex + 1))} disabled={safeIndex === maxIndex} aria-label="Next stories"><ChevronRight /></button>
        </div>
      </div>

      <div className="stories-viewport">
        <motion.div
          className="stories-track"
          animate={{ x: `calc(var(--story-slide) * ${-safeIndex})` }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 30 }}
          drag={mobile && !reduceMotion ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={(_, info) => {
            if (info.offset.x < -45) setIndex(Math.min(maxIndex, safeIndex + 1));
            if (info.offset.x > 45) setIndex((value) => Math.max(0, value - 1));
          }}
        >
          {stories.map((story) => (
            <article className={`story-card ${story.featured ? "featured" : ""}`} key={story.id}>
              <div className="image-zoom">
                <Image
                  src={story.image}
                  alt={`${story.name}, ${story.role}${story.company ? ` at ${story.company}` : ""}`}
                  fill
                  loading="eager"
                  unoptimized
                  sizes={story.featured ? "(max-width: 768px) 88vw, 45vw" : "(max-width: 768px) 88vw, 24vw"}
                />
              </div>
              <div className="story-caption">
                <p><strong>{story.name}</strong><span>{story.role}{story.company ? `, ${story.company}` : ""}</span></p>
                {story.featured && <button ref={triggerRef} type="button" onClick={() => setModalOpen(true)} aria-label={`Play ${story.name} customer story`}><Play fill="currentColor" /></button>}
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}>
            <motion.div ref={modalRef} className="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-title" initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}>
              <button className="modal-close" type="button" onClick={() => setModalOpen(false)} aria-label="Close customer story"><X /></button>
              <span className="modal-play" aria-hidden="true"><Play fill="currentColor" /></span>
              <h3 id="video-title">Emily’s manufacturing story</h3>
              <p>Video placeholder. No external media loaded.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
