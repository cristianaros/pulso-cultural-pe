import Image from "next/image";
import { pulsoContent } from "@/data/pulsoContent";
import { Bilingual } from "@/components/ui/Bilingual";

export function AboutSection() {
  const { about } = pulsoContent;

  return (
    <section id="about">
      <div className="wrap">
        <Image
          className="flor"
          src={about.flower.src}
          width={about.flower.width}
          height={about.flower.height}
          unoptimized={about.flower.unoptimized}
          alt=""
        />
        <div className="kicker">
          {about.kickerPrefix}
          <Bilingual text={about.kickerLabel} />
        </div>
        <h2>
          <Bilingual text={about.heading} />
        </h2>
        <div className="about-copy">
          {about.paragraphs.map((paragraph, idx) => (
            <p key={idx}>
              <Bilingual text={paragraph} />
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
