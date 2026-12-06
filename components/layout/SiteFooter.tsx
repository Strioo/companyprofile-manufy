"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { navigation } from "@/data/site";

export function SiteFooter() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setMessage("Thanks — you’re on the list.");
    form.reset();
  }

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <h2>Building Tomorrow’s<br />Success Stories</h2>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
        </div>
        <div className="newsletter">
          <h3>Subscribe to<br />our newsletter</h3>
          <form onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" name="email" type="email" placeholder="Enter your email" required autoComplete="email" />
            <button type="submit" aria-label="Subscribe to newsletter"><ArrowRight aria-hidden="true" /></button>
          </form>
          <p className="form-message" role="status" aria-live="polite">{message}</p>
        </div>
      </div>
      <div className="footer-display" aria-hidden="true" data-wordmark="[MANUFACTURE]" />
      <div className="footer-bottom">
        <div className="socials" aria-label="Social links">
          <a href="#contact" aria-label="LinkedIn">
            <Image src="/Icons/linkeidn-icons.png" alt="" width={22} height={22} loading="eager" unoptimized />
          </a>
          <a href="#contact" aria-label="X">
            <Image src="/Icons/x-icons.png" alt="" width={22} height={22} loading="eager" unoptimized />
          </a>
          <a href="#contact" aria-label="Instagram">
            <Image src="/Icons/instagram-icons.png" alt="" width={22} height={22} loading="eager" unoptimized />
          </a>
        </div>
        <p>© 2026 Manufy. All rights reserved.</p>
        <div className="legal-links">
          <a href="#contact">Privacy Policy</a>
          <a href="#contact">Terms &amp; Conditions</a>
          <a href="#contact">Support</a>
        </div>
      </div>
    </footer>
  );
}
