import Image from "next/image";
import { pulsoContent } from "@/data/pulsoContent";
import { Bilingual } from "@/components/ui/Bilingual";

export function CultureSection() {
  const { culture } = pulsoContent;

  return (
    <section id="culture" className="wrap">
      <div className="kicker">{culture.kicker}</div>
      <h2>
        <Bilingual text={culture.heading} />
      </h2>

      <div className="scenes">
        {culture.scenes.map((scene) => (
          <article key={scene.id}>
            <Image
              src={scene.asset.src}
              alt={scene.alt}
              width={scene.asset.width}
              height={scene.asset.height}
              sizes="(max-width: 760px) 32vw, 270px"
              quality={90}
            />
            <h3>
              <Bilingual text={scene.title} />
            </h3>
            <p>
              <Bilingual text={scene.description} />
            </p>
          </article>
        ))}
      </div>

      {culture.details.map((detail) => (
        <details key={detail.id}>
          <summary>
            <span>
              <Bilingual text={detail.title} />
            </span>
          </summary>
          <p>
            <Bilingual text={detail.description} />
          </p>
        </details>
      ))}
    </section>
  );
}
