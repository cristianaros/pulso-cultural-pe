import Image from "next/image";
import { pulsoContent } from "@/data/pulsoContent";
import { Bilingual } from "@/components/ui/Bilingual";

export function CultureSection() {
  const { culture } = pulsoContent;

  return (
    <section id="culture" className="wrap">
      <div className="kicker">
        {culture.kickerPrefix}
        <Bilingual text={culture.kickerLabel} />
      </div>
      <h2>
        <Bilingual text={culture.heading} />
      </h2>
      <p className="culture-intro">
        <Bilingual text={culture.intro} />
      </p>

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

      <div className="motifs">
        {culture.details.map((detail) => (
          <article key={detail.id}>
            <Image
              src={detail.asset.src}
              alt=""
              width={detail.asset.width}
              height={detail.asset.height}
              sizes="(max-width: 760px) 26vw, 144px"
              quality={90}
            />
            <h3><Bilingual text={detail.title} /></h3>
            <p><Bilingual text={detail.description} /></p>
          </article>
        ))}
      </div>

      <p className="culture-more">
        <a href="#retablo">
          <Bilingual text={culture.exploreRetabloCta} />
          {"\u3000↓"}
        </a>
      </p>
    </section>
  );
}
