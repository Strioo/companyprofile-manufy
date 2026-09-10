import Image from "next/image";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

const thumbnails = [
  "/images/manufy/worker-2.jpg",
  "/images/manufy/worker-3.jpg",
  "/images/manufy/worker-4.jpg",
  "/images/manufy/worker-5.jpg",
];

export function AboutSection() {
  return (
    <section className="about-section section-shell" id="about" aria-labelledby="about-title">
      <Reveal>
        <Eyebrow>About Us</Eyebrow>
        <h2 id="about-title">Trusted partner for over 20 years<br /><span>of industry excellence</span></h2>
      </Reveal>

      <Reveal className="about-proof" stagger>
        <div className="worker-thumbnails">
          {thumbnails.map((src, index) => (
            <div className="worker-thumb" key={src}>
              <Image
                src={src}
                alt={`Manufy manufacturing team member ${index + 1}`}
                fill
                unoptimized
                sizes="(max-width: 767px) 70px, 112px"
              />
            </div>
          ))}
        </div>
        <p>We’re committed to quality, innovation, and customer satisfaction.</p>
      </Reveal>

      <div className="about-detail">
        <Reveal className="about-portrait image-zoom">
          <Image
            src="/images/manufy/worker-1.jpg"
            alt="Manufy engineer inspecting factory equipment"
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </Reveal>
        <Reveal className="about-description">
          <p>Our company delivers precision manufacturing services tailored to diverse industries, from automotive to aerospace.</p>
          <div className="stats" aria-label="Company performance">
            <div className="stat">
              <strong><CountUp value={10} suffix="M+" /></strong>
              <span>Parts manufactured with zero compromise</span>
            </div>
            <div className="stat">
              <strong><CountUp value={98} suffix="%" /></strong>
              <span>On-time delivery rate across programs</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
