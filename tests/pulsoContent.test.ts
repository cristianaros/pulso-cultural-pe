import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { pulsoContent, ticketViews } from "../src/data/pulsoContent.ts";
import { categoryPrices, designPrices, getProductPrice } from "../src/data/productPrices.ts";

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
  assert.deepEqual(postcards.map((item) => item.description.es), [
    "Mujer", "Colibrí", "Reverso común",
  ]);
  assert.equal(postcards[2].assets[0].src, "/assets/postcards/postcard-03-reverso.webp");

  const stickers = pulsoContent.goods.items.filter(
    (item) => item.category === "stick",
  );
  assert.equal(stickers.length, 12);
  assert.equal(
    stickers.every((item) => !/back|patron/.test(item.assets[0].src)),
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
  assert.match(pulsoContent.special.desktopHint.es, /clic.+ampliar/);
  assert.match(pulsoContent.special.mobileHint.es, /ampliar.+desliza/);
});

test("ticket gallery pairs each front with the matching GRACIAS reverse", () => {
  assert.equal(ticketViews.length, 6);
  pulsoContent.special.tickets.forEach((ticket, index) => {
    const front = ticketViews[index * 2];
    const back = ticketViews[index * 2 + 1];
    assert.equal(front.isBack, false);
    assert.equal(back.isBack, true);
    assert.deepEqual(front.name, ticket.name);
    assert.deepEqual(back.name, ticket.name);
    assert.equal(front.asset.src, `/assets/tickets/${index + 1}-front.png`);
    assert.equal(back.asset.src, `/assets/tickets/${index + 1}-back.png`);
  });
});

test("a specific price can override or hide the category price", () => {
  const bag = pulsoContent.goods.items.find((item) => item.id === "paper-bag-1");
  assert.ok(bag);
  const previous = categoryPrices.bag;
  const override = designPrices[bag.id];
  try {
    categoryPrices.bag = "¥500";
    delete designPrices[bag.id];
    assert.equal(getProductPrice(bag), "¥500");
    designPrices[bag.id] = "¥600";
    assert.equal(getProductPrice(bag), "¥600");
    designPrices[bag.id] = "";
    assert.equal(getProductPrice(bag), "");
  } finally {
    categoryPrices.bag = previous;
    if (override === undefined) delete designPrices[bag.id];
    else designPrices[bag.id] = override;
  }
});

test("section 07 Visit and Footer match Guia 02 copy", () => {
  assert.equal(pulsoContent.visit.gallery.ja, "1号館 1階　ギャラリーAMI");
  assert.equal(pulsoContent.visit.address.ja.includes("〒151-0051"), true);
  assert.equal(pulsoContent.footer.copyright, "© 2027 PULSO");
});

test("product filters have unique designs and all ten paper bag views", () => {
  const { goods } = pulsoContent;
  const designs = goods.categories.slice(1).map(({ id }) =>
    goods.items.filter((item) => item.category === id),
  );
  assert.deepEqual(designs.map((group) => group.length), [3, 3, 9, 14, 12, 5]);
  const views = designs.flat().flatMap((item) => [
    ...item.assets,
    ...(item.alternateAsset ? [item.alternateAsset] : []),
  ]);
  assert.equal(new Set(views.map((view) => view.src)).size, views.length);
  assert.equal(views.filter((view) => view.src.includes("/paper-bags/")).length, 10);
  for (const view of views) {
    assert.ok(existsSync(`public${view.src}`), view.src);
  }
});

test("the two frontal photos share a canvas and each ticket has two distinct faces", () => {
  const [closed, open] = pulsoContent.retablo.photos;
  assert.equal(closed.asset.width, open.asset.width);
  assert.equal(closed.asset.height, open.asset.height);
  const faces = pulsoContent.special.tickets.flatMap((ticket) => [
    ticket.asset, ticket.backAsset,
  ]);
  assert.equal(new Set(faces.map((face) => face.src)).size, 6);
  for (const face of faces) {
    assert.ok(Math.abs(face.width / face.height - 60 / 126) < 0.001);
    assert.ok(existsSync(`public${face.src}`), face.src);
  }
});
