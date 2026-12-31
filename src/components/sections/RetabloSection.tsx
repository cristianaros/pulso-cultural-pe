import Image from "next/image";
import { pulsoContent } from "@/data/pulsoContent";
import { Bilingual } from "@/components/ui/Bilingual";

export function RetabloSection() {
  const { retablo } = pulsoContent;

  return (
    <section id="retablo">
      <div className="wrap split">
        <figure>
          <Image
            src={retablo.illustration.src}
            alt="Retablo"
            width={retablo.illustration.width}
            height={retablo.illustration.height}
            unoptimized={retablo.illustration.unoptimized}
          />
          <figcaption>{retablo.caption}</figcaption>
        </figure>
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
