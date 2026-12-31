import { pulsoContent } from "@/data/pulsoContent";
import { Bilingual } from "@/components/ui/Bilingual";
import { SpecialTicketsClient } from "@/components/sections/SpecialTicketsClient";

export function SpecialSection() {
  const { special } = pulsoContent;

  return (
    <>
      <section id="special">
        <div className="wrap split">
          <div>
            <div className="kicker">
              {special.kickerPrefix}
              <Bilingual text={special.kickerLabel} />
            </div>
            <h2>
              <Bilingual text={special.heading} />
            </h2>
            <p>
              <Bilingual text={special.description} />
            </p>
            <b className="ticket-hint-desktop">
              <span>
                <Bilingual text={special.desktopHint} />
              </span>
            </b>
            <b className="ticket-hint-mobile">
              <span>
                <Bilingual text={special.mobileHint} />
              </span>
            </b>
          </div>

          <SpecialTicketsClient />
        </div>
      </section>

      <div className="trim" />
    </>
  );
}
