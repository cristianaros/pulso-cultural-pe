import type {
  GoodCategoryId,
  GoodFilterCategory,
  GoodItem,
  GoodVariant,
} from "../types/pulso";

export function getCategoryOrder(
  categories: readonly GoodFilterCategory[],
): readonly GoodVariant[] {
  return categories
    .map((category) => category.id)
    .filter((id): id is GoodVariant => id !== "all");
}

export function getGoodsForCategory(
  items: readonly GoodItem[],
  category: GoodCategoryId,
): readonly GoodItem[] {
  if (category === "all") return items;
  return items.filter((item) => item.category === category);
}

export function clampIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return Math.max(0, Math.min(index, length - 1));
}

export function stepVariantIndex(
  current: number,
  delta: number,
  length: number,
): number {
  return clampIndex(current + delta, length);
}

export function stepCategoryId(
  categories: readonly GoodFilterCategory[],
  current: GoodVariant,
  delta: number,
): GoodVariant | null {
  const order = getCategoryOrder(categories);
  const currentIndex = order.indexOf(current);
  if (currentIndex === -1) return null;
  const nextIndex = currentIndex + delta;
  if (nextIndex < 0 || nextIndex >= order.length) return null;
  return order[nextIndex];
}

export function formatTwoDigitCounter(index: number, total: number): string {
  const safeTotal = Math.max(1, total);
  const safeIndex = clampIndex(index, safeTotal) + 1;
  return `${String(safeIndex).padStart(2, "0")} / ${String(safeTotal).padStart(2, "0")}`;
}
