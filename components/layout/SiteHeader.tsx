"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const media = window.matchMedia("(min-width: 768px)");
    const onResize = () => { if (media.matches) setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark focus-ring" href="#home" aria-label="Manufy home">
          <Image className="wordmark-logo" src="/Icons/logo.svg" alt="" width={32} height={32} priority />
          <span>Manufy</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item, index) => (
            <span className="nav-item-wrap" key={item.href}>
              <a href={item.href}>{item.label}</a>
              {index < navigation.length - 1 && <span aria-hidden="true">•</span>}
            </span>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-login" href="#contact">Login</a>
          <a className="header-register" href="#contact">Register</a>
        </div>

        <button
          ref={menuButtonRef}
          className="menu-button focus-ring"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}>Login</a>
            <a className="mobile-register" href="#contact" onClick={() => setOpen(false)}>Register</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
