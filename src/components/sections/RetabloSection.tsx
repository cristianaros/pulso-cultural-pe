import { pulsoContent } from "@/data/pulsoContent";
import { Bilingual } from "@/components/ui/Bilingual";
import { RetabloGalleryClient } from "@/components/sections/RetabloGalleryClient";

export function RetabloSection() {
  const { retablo } = pulsoContent;

  return (
    <section id="retablo">
      <div className="wrap split">
        <RetabloGalleryClient />
        <div>
          <div className="kicker">
            {retablo.kickerPrefix}
            <Bilingual text={retablo.kickerLabel} />
          </div>
          <h2>
            <Bilingual text={retablo.heading} />
          </h2>
          {retablo.paragraphs.map((paragraph, idx) => (
            <p key={idx}>
              <Bilingual text={paragraph} />
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
