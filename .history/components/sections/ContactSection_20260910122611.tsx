import Image from "next/image";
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
        <Button href="#contact">Get in touch</Button>
      </Reveal>
      <Reveal className="contact-image contact-image-left image-zoom">
        <Image src="/images/manufy/cta-1.jpg" alt="" fill unoptimized sizes="(max-width: 768px) 42vw, 285px" />
      </Reveal>
      <Reveal className="contact-image contact-image-right image-zoom">
        <Image src="/images/manufy/cta-3.jpg" alt="" fill unoptimized sizes="(max-width: 768px) 42vw, 285px" />
      </Reveal>
    </section>
  );
}
