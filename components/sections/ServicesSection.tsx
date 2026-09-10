import { Boxes, Factory, Settings, Stamp } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { services, type ServiceIcon } from "@/data/services";

const icons: Record<ServiceIcon, typeof Settings> = {
  settings: Settings,
  factory: Factory,
  download: Stamp,
  boxes: Boxes,
};

export function ServicesSection() {
  return (
    <section className="services-section section-shell" id="services" aria-labelledby="services-title">
      <div className="services-intro">
        <Reveal>
          <Eyebrow>Our Services</Eyebrow>
          <h2 id="services-title">Comprehensive<br />Manufacturing<br />Services</h2>
        </Reveal>
      </div>

      <div className="services-viewport">
        <div className="services-track">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <Reveal className="service-card" key={service.id}>
                <span className="service-icon"><Icon aria-hidden="true" /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
