import { pulsoContent } from "@/data/pulsoContent";
import { Bilingual } from "@/components/ui/Bilingual";
import { GoodsGalleryClient } from "@/components/sections/GoodsGalleryClient";

export function GoodsSection() {
  const { goods } = pulsoContent;

  return (
    <section id="goods">
      <div className="wrap">
        <div className="kicker">
          {goods.kickerPrefix}
          <Bilingual text={goods.kickerLabel} />
        </div>
        <h2>
          <Bilingual text={goods.heading} />
        </h2>

        <GoodsGalleryClient />

        <p className="note">
          <span>
            <Bilingual text={goods.note} />
          </span>
        </p>
      </div>
    </section>
  );
}
