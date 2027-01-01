"use client";

import { useState } from "react";
import {
  getGoodsByCategory,
  useLanguage,
  usePreviewModal,
} from "@/context/PulsoProviders";
import { ProductPrice } from "@/components/ui/ProductPrice";
import { pulsoContent } from "@/data/pulsoContent";
import { getCategoryOrder, stepVariantIndex } from "@/lib/goodsNavigation";
import type { GoodCategoryId, GoodVariant } from "@/types/pulso";
import { GALLERY_IMAGE_SIZES, GoodArtCard } from "@/components/ui/GoodArtCard";

const INITIAL_VARIANT_INDICES: Record<GoodVariant, number> = {
  post: 0,
  tote: 0,
  pin: 0,
  key: 0,
  stick: 0,
  bag: 0,
};

export function GoodsGalleryClient() {
  const { t } = useLanguage();
  const { openGood } = usePreviewModal();
  const [selectedCategory, setSelectedCategory] =
    useState<GoodCategoryId>("all");
  const [variantIndices, setVariantIndices] = useState<
    Record<GoodVariant, number>
  >(INITIAL_VARIANT_INDICES);
  const { goods } = pulsoContent;
  const categoryOrder = getCategoryOrder(goods.categories);

  const stepCardVariant = (cat: GoodVariant, delta: number, count: number) => {
    setVariantIndices((prev) => ({
      ...prev,
      [cat]: stepVariantIndex(prev[cat], delta, count),
    }));
  };

  return (
    <>
      <div id="filters">
        {goods.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={cat.id === selectedCategory}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {t(cat.label)}
          </button>
        ))}
      </div>

      <div id="gallery">
        {selectedCategory === "all"
          ? categoryOrder.map((cat) => {
              const list = getGoodsByCategory(cat);
              const activeIdx = variantIndices[cat];
              const activeItem = list[activeIdx];
              if (!activeItem) return null;
              const titleText = t(activeItem.name);
              const count = list.length;

              return (
                <article key={cat} className="item item-card">
                  <button
                    type="button"
                    className="item-trigger"
                    onClick={() => openGood(cat, activeIdx)}
                  >
                    <GoodArtCard
                      item={activeItem}
                      alt={t(activeItem.description)}
                      sizes={GALLERY_IMAGE_SIZES}
                    />
                    <b>{titleText}</b>
                    <ProductPrice item={activeItem} />
                  </button>

                  <div className="card-step">
                    {count > 1 ? (
                      <>
                        <button
                          type="button"
                          className="step-btn"
                          disabled={activeIdx === 0}
                          aria-label={`${titleText}: ${t(pulsoContent.dialog.prevImageAria)}`}
                          onClick={() => stepCardVariant(cat, -1, count)}
                        >
                          ‹
                        </button>
                        <span className="card-num" aria-live="polite">
                          {String(activeIdx + 1).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          className="step-btn"
                          disabled={activeIdx >= count - 1}
                          aria-label={`${titleText}: ${t(pulsoContent.dialog.nextImageAria)}`}
                          onClick={() => stepCardVariant(cat, 1, count)}
                        >
                          ›
                        </button>
                      </>
                    ) : (
                      <span className="card-num">01</span>
                    )}
                  </div>
                </article>
              );
            })
          : getGoodsByCategory(selectedCategory).map((item, displayedIndex) => (
              <button
                key={item.id}
                type="button"
                className="item"
                onClick={() => openGood(selectedCategory, displayedIndex)}
              >
                <GoodArtCard
                  item={item}
                  alt={t(item.description)}
                  sizes={GALLERY_IMAGE_SIZES}
                />
                <b>{t(item.name)}</b>
                <ProductPrice item={item} />
              </button>
            ))}
      </div>
    </>
  );
}
