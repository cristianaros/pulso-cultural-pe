import assert from "node:assert/strict";
import test from "node:test";
import { pulsoContent } from "../src/data/pulsoContent.ts";

test("header nav matches Guia 02 exact labels", () => {
  assert.deepEqual(
    pulsoContent.header.nav.map((item) => item.label),
    [
      { ja: "PULSOとは", es: "Sobre PULSO" },
      { ja: "ペルーの文化", es: "Cultura peruana" },
      { ja: "レタブロ", es: "Retablo" },
      { ja: "オリジナルグッズ", es: "Productos originales" },
      { ja: "記念チケット", es: "Tickets conmemorativos" },
      { ja: "開催情報", es: "Exposición" },
    ],
  );
});

test("section 02 About has 4 paragraphs and exact heading", () => {
  assert.equal(pulsoContent.about.heading.ja, "ペルーの文化を、もっと身近に。");
  assert.equal(
    pulsoContent.about.heading.es,
    "La cultura peruana, más cerca de ti.",
  );
  assert.equal(pulsoContent.about.paragraphs.length, 4);
});

test("section 03 Culture has intro, 3 scenes, explore CTA, and 5 details", () => {
  assert.equal(pulsoContent.culture.scenes.length, 3);
  assert.equal(pulsoContent.culture.details.length, 5);
  assert.equal(
    pulsoContent.culture.exploreRetabloCta.ja,
    "レタブロについてもっと見る",
  );
  assert.equal(
    pulsoContent.culture.exploreRetabloCta.es,
    "Descubrir el retablo",
  );
});

test("section 04 Retablo has 3 paragraphs and 12 transparent photos", () => {
  assert.equal(
    pulsoContent.retablo.heading.es,
    "Una historia dentro de una pequeña caja",
  );
  assert.equal(pulsoContent.retablo.paragraphs.length, 3);
  assert.equal(pulsoContent.retablo.photos.length, 12);
  assert.equal(pulsoContent.retablo.openDoorsLabel.ja, "扉を開く");
  assert.equal(pulsoContent.retablo.openDoorsLabel.es, "Abrir puertas");
  assert.equal(pulsoContent.retablo.closeDoorsLabel.ja, "扉を閉じる");
  assert.equal(pulsoContent.retablo.closeDoorsLabel.es, "Cerrar puertas");
});

test("section 05 Goods omits duplicate postcard0, omits sticker backs, and uses category-only names", () => {
  assert.equal(
    pulsoContent.goods.items.some((item) =>
      item.assets.some((a) => a.src.includes("postcard0.webp")),
    ),
    false,
  );
  const postcards = pulsoContent.goods.items.filter(
    (item) => item.category === "post",
  );
  assert.equal(postcards.length, 4);

  const stickers = pulsoContent.goods.items.filter(
    (item) => item.category === "stick",
  );
  assert.equal(stickers.length, 24);
  assert.equal(
    stickers.every((item) => item.backAsset === undefined),
    true,
  );

  const categoryLabels = new Map(
    pulsoContent.goods.categories.map((cat) => [cat.id, cat.label]),
  );
  for (const item of pulsoContent.goods.items) {
    assert.deepEqual(item.name, categoryLabels.get(item.category));
  }
});

test("section 06 Special removes random delivery copy and exposes 3 tickets", () => {
  assert.equal(pulsoContent.special.description.ja.includes("ランダム"), false);
  assert.equal(pulsoContent.special.description.es.includes("azar"), false);
  assert.equal(pulsoContent.special.tickets.length, 3);
});

test("section 07 Visit and Footer match Guia 02 copy", () => {
  assert.equal(pulsoContent.visit.gallery.ja, "1号館 1階　ギャラリーAMI");
  assert.equal(pulsoContent.visit.address.ja.includes("〒151-0051"), true);
  assert.equal(pulsoContent.footer.copyright, "© 2027 PULSO");
});
