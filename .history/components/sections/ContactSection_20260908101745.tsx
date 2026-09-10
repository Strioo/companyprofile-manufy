import Image from "next/image";
import { Star } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  return (
    <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
      <div className="contact-orbits" aria-hidden="true"><span /><span /><span /></div>
      <p className="contact-note">We’ll help meet your<br />manufacturing goals.</p>
      <Reveal className="contact-content">
        <h2 id="contact-title">Ready To Start<br />Your Project?</h2>
        <p>Let’s discuss how we can help you achieve your manufacturing goals.</p>
        <Button href="mailto:hello@manufy.example">Get in touch</Button>
      </Reveal>
      <Reveal className="contact-image contact-image-left image-zoom">
        <Image src="/images/manufy/contact-team.svg" alt="Manufacturing team collaborating around production equipment" fill sizes="(max-width: 768px) 42vw, 260px" />
      </Reveal>
      <Reveal className="contact-image contact-image-right image-zoom">
        <Image src="/images/manufy/hero-factory.svg" alt="Engineers discussing a manufacturing project" fill sizes="(max-width: 768px) 42vw, 280px" />
      </Reveal>
      <div className="rating" aria-label="Rated 5 out of 5"><Star fill="currentColor" aria-hidden="true" /> <strong>5.0</strong></div>
    </section>
  );
}
