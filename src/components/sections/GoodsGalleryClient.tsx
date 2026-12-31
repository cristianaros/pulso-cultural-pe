"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  getGoodsByCategory,
  useLanguage,
  usePreviewModal,
} from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import { getCategoryOrder, stepVariantIndex } from "@/lib/goodsNavigation";
import type { GoodCategoryId, GoodVariant, ImageAsset } from "@/types/pulso";
import { GALLERY_IMAGE_SIZES, GoodArtCard } from "@/components/ui/GoodArtCard";

const PREWARM_ASSETS: readonly ImageAsset[] = (() => {
  const seen = new Set<string>();
  const unique: ImageAsset[] = [];
  for (const item of pulsoContent.goods.items) {
    for (const asset of item.assets) {
      if (!seen.has(asset.src)) {
        seen.add(asset.src);
        unique.push(asset);
      }
    }
  }
  return unique;
})();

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
  const [shouldPrewarm, setShouldPrewarm] = useState(false);
  const filtersRef = useRef<HTMLDivElement | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const { goods } = pulsoContent;

  useEffect(() => {
    if (shouldPrewarm || typeof window === "undefined") return;
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData || /^(slow-2g|2g)$/.test(conn?.effectiveType ?? "")) {
      return;
    }

    const section = document.getElementById("goods");
    if (!section || !("IntersectionObserver" in window)) {
      const id = window.setTimeout(() => setShouldPrewarm(true), 1200);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPrewarm(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldPrewarm]);

  const categoryOrder = useMemo(
    () => getCategoryOrder(goods.categories),
    [goods.categories],
  );

  const groupedByCategory = useMemo(() => {
    const map = new Map<GoodVariant, ReturnType<typeof getGoodsByCategory>>();
    for (const cat of categoryOrder) {
      map.set(cat, getGoodsByCategory(cat));
    }
    return map;
  }, [categoryOrder]);

  const filteredItems = useMemo(
    () =>
      selectedCategory === "all" ? [] : getGoodsByCategory(selectedCategory),
    [selectedCategory],
  );

  const stepCardVariant = (cat: GoodVariant, delta: number, count: number) => {
    setShouldPrewarm(true);
    setVariantIndices((prev) => ({
      ...prev,
      [cat]: stepVariantIndex(prev[cat], delta, count),
    }));
  };

  const handleGallerySwipeEnd = (e: React.TouchEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const ids = goods.categories.map((c) => c.id);
    const next = ids.indexOf(selectedCategory) + (dx < 0 ? 1 : -1);
    if (next < 0 || next >= ids.length) return;
    setShouldPrewarm(true);
    setSelectedCategory(ids[next]);
  };

  const handleSelectFilter = (
    categoryId: GoodCategoryId,
    buttonIndex: number,
  ) => {
    setShouldPrewarm(true);
    setSelectedCategory(categoryId);
    requestAnimationFrame(() => {
      const btn = filtersRef.current?.children[buttonIndex] as
        HTMLButtonElement | undefined;
      btn?.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <div id="filters" ref={filtersRef}>
        {goods.categories.map((cat, btnIdx) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={cat.id === selectedCategory}
            onClick={() => handleSelectFilter(cat.id, btnIdx)}
          >
            {t(cat.label)}
          </button>
        ))}
      </div>

      <div
        id="gallery"
        onTouchStart={(e) => {
          swipeStart.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
          };
        }}
        onTouchEnd={handleGallerySwipeEnd}
      >
        {selectedCategory === "all"
          ? categoryOrder.map((cat) => {
              const list = groupedByCategory.get(cat) ?? [];
              const activeIdx = Math.min(
                variantIndices[cat] ?? 0,
                Math.max(0, list.length - 1),
              );
              const activeItem = list[activeIdx];
              if (!activeItem) return null;
              const categoryMeta = goods.categories.find((c) => c.id === cat);
              const titleText = categoryMeta
                ? t(categoryMeta.label)
                : t(activeItem.name);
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
                      sizes={GALLERY_IMAGE_SIZES}
                    />
                    <b>{titleText}</b>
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
                        <span className="card-num">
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
          : filteredItems.map((item, displayedIndex) => (
              <button
                key={item.id}
                type="button"
                className="item"
                onClick={() => openGood(selectedCategory, displayedIndex)}
              >
                <GoodArtCard item={item} sizes={GALLERY_IMAGE_SIZES} />
                <b>{t(item.name)}</b>
              </button>
            ))}
      </div>

      {shouldPrewarm && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            width: 0,
            height: 0,
            overflow: "hidden",
            opacity: 0,
            pointerEvents: "none",
          }}
        >
          {PREWARM_ASSETS.map((asset) => (
            <Image
              key={asset.src}
              src={asset.src}
              width={asset.width}
              height={asset.height}
              unoptimized={asset.unoptimized}
              loading="eager"
              sizes={GALLERY_IMAGE_SIZES}
              quality={90}
              alt=""
            />
          ))}
        </div>
      )}
    </>
  );
}
