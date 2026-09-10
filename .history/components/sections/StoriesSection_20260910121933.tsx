import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { GridLines } from "@/components/ui/GridLines";
import { stories } from "@/data/stories";

export function StoriesSection() {
  return (
    <section className="stories-section section-shell" aria-labelledby="stories-title">
      <GridLines columns={7} />
      <div className="stories-heading">
        <h2 id="stories-title">Customer<br /><span>Stories</span></h2>
        <p>Exploring the transformative impact of our solutions on customers.</p>
      </div>

      <div className="stories-viewport">
        <div className="stories-track">
          {stories.map((story) => (
            <Reveal className="story-card" key={story.id}>
              <div className="image-zoom">
                <Image
                  src={story.image}
                  alt={`${story.name}, ${story.role}${story.company ? ` at ${story.company}` : ""}`}
                  fill
                  loading="eager"
                  unoptimized
                  sizes="(max-width: 767px) calc(100vw - 2rem), 33vw"
                />
              </div>
              <div className="story-caption">
                <p><strong>{story.name}</strong><span>{story.role}{story.company ? `, ${story.company}` : ""}</span></p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
