import Image from "next/image";
import { pulsoContent } from "@/data/pulsoContent";
import { Bilingual } from "@/components/ui/Bilingual";

export function HeroSection() {
  const { hero } = pulsoContent;

  return (
    <>
      <section className="hero">
        <Image
          className="land"
          src={hero.land.src}
          width={hero.land.width}
          height={hero.land.height}
          unoptimized={hero.land.unoptimized}
          loading="eager"
          alt=""
        />
        <Image
          className="woman"
          src={hero.woman.src}
          width={hero.woman.width}
          height={hero.woman.height}
          unoptimized={hero.woman.unoptimized}
          loading="eager"
          alt=""
        />
        <Image
          className="bird"
          src={hero.bird.src}
          width={hero.bird.width}
          height={hero.bird.height}
          unoptimized={hero.bird.unoptimized}
          loading="eager"
          alt=""
        />

        <div className="intro">
          <h1>
            <Image
              src={hero.logo.src}
              width={hero.logo.width}
              height={hero.logo.height}
              unoptimized={hero.logo.unoptimized}
              preload
              fetchPriority="high"
              alt="PULSO"
            />
          </h1>

          <div className="slogan">
            <Bilingual text={hero.slogan} />
          </div>

          <div className="event">
            <Bilingual text={hero.event} />
          </div>

          <div className="date">
            <span className="only-ja">
              {hero.dateStart} <small>{hero.dayStart.ja}</small> —{" "}
              {hero.dateEnd} <small>{hero.dayEnd.ja}</small>
            </span>
            <span className="only-es date-es">{hero.dateTextEs}</span>
          </div>

          <div className="venue">
            {`${hero.hours}\u3000`}
            <span>
              <Bilingual text={hero.admission} />
            </span>
            <br />
            <span>
              <Bilingual text={hero.venue} />
            </span>
          </div>

          <a href="#visit" className="cta">
            <span>
              <Bilingual text={hero.cta} />
            </span>
            {"\u3000↓"}
          </a>
        </div>
      </section>

      <div className="trim" />
    </>
  );
}
