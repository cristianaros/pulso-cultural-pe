import { pulsoContent } from "@/data/pulsoContent";
import { Bilingual } from "@/components/ui/Bilingual";

export function VisitSection() {
  const { visit } = pulsoContent;

  return (
    <section id="visit">
      <div className="wrap split">
        <div>
          <div className="kicker">
            {visit.kickerPrefix}
            <Bilingual text={visit.kickerLabel} />
          </div>
          <h2>
            <Bilingual text={visit.heading} />
          </h2>
          <div className="date">
            <Bilingual text={visit.dateRange} />
          </div>
          <p>
            {`${visit.hours}\u3000/\u3000`}
            <span>
              <Bilingual text={visit.admission} />
            </span>
          </p>
        </div>

        <div>
          <h3>
            <Bilingual text={visit.school} />
          </h3>
          <p className="visit-meta">
            <Bilingual text={visit.gallery} />
            <br />
            <Bilingual text={visit.address} />
            <br />
            <Bilingual text={visit.access} />
          </p>
          <a
            className="cta visit-maps"
            href={visit.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>
              <Bilingual text={visit.mapsCta} />
            </span>
            {"\u3000↗"}
          </a>
        </div>
      </div>
    </section>
  );
}
