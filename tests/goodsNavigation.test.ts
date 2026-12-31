import assert from "node:assert/strict";
import test from "node:test";
import {
  clampIndex,
  formatTwoDigitCounter,
  getCategoryOrder,
  getGoodsForCategory,
  stepCategoryId,
  stepVariantIndex,
} from "../src/lib/goodsNavigation.ts";
import type { GoodFilterCategory, GoodItem } from "../src/types/pulso.ts";

const SAMPLE_CATEGORIES: readonly GoodFilterCategory[] = [
  { id: "all", label: { ja: "すべて", es: "Todos" } },
  { id: "post", label: { ja: "ポストカード", es: "Postales" } },
  { id: "tote", label: { ja: "トートバッグ", es: "Bolsas de tela" } },
  { id: "pin", label: { ja: "缶バッジ", es: "Pines" } },
  {
    id: "key",
    label: { ja: "アクリルキーホルダー", es: "Llaveros acrílicos" },
  },
  { id: "stick", label: { ja: "ステッカー", es: "Stickers" } },
  { id: "bag", label: { ja: "紙袋", es: "Bolsas de papel" } },
];

const makeItem = (id: string, category: GoodItem["category"]): GoodItem => ({
  id,
  category,
  variant: category,
  bgColor: "#fff5e5",
  assets: [],
  name: { ja: id, es: id },
  description: { ja: id, es: id },
});

const SAMPLE_ITEMS: readonly GoodItem[] = [
  makeItem("post-1", "post"),
  makeItem("post-2", "post"),
  makeItem("tote-1", "tote"),
  makeItem("pin-1", "pin"),
];

test("getCategoryOrder excludes 'all' and keeps exact 6 categories", () => {
  assert.deepEqual(getCategoryOrder(SAMPLE_CATEGORIES), [
    "post",
    "tote",
    "pin",
    "key",
    "stick",
    "bag",
  ]);
});

test("getGoodsForCategory filters strictly by category", () => {
  assert.equal(getGoodsForCategory(SAMPLE_ITEMS, "all").length, 4);
  assert.deepEqual(
    getGoodsForCategory(SAMPLE_ITEMS, "post").map((item) => item.id),
    ["post-1", "post-2"],
  );
  assert.deepEqual(getGoodsForCategory(SAMPLE_ITEMS, "bag"), []);
});

test("clampIndex and stepVariantIndex stop at 0 and length - 1 without wrapping", () => {
  assert.equal(clampIndex(-2, 4), 0);
  assert.equal(clampIndex(9, 4), 3);
  assert.equal(clampIndex(0, 0), 0);

  assert.equal(stepVariantIndex(0, -1, 4), 0);
  assert.equal(stepVariantIndex(0, 1, 4), 1);
  assert.equal(stepVariantIndex(3, 1, 4), 3);
  assert.equal(stepVariantIndex(3, -1, 4), 2);
});

test("stepCategoryId moves between adjacent categories and stops at ends", () => {
  assert.equal(stepCategoryId(SAMPLE_CATEGORIES, "post", -1), null);
  assert.equal(stepCategoryId(SAMPLE_CATEGORIES, "post", 1), "tote");
  assert.equal(stepCategoryId(SAMPLE_CATEGORIES, "tote", -1), "post");
  assert.equal(stepCategoryId(SAMPLE_CATEGORIES, "bag", 1), null);
});

test("formatTwoDigitCounter pads index and total to 2 digits", () => {
  assert.equal(formatTwoDigitCounter(0, 4), "01 / 04");
  assert.equal(formatTwoDigitCounter(3, 4), "04 / 04");
  assert.equal(formatTwoDigitCounter(13, 14), "14 / 14");
});
