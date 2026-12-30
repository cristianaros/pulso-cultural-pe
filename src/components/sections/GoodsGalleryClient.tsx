"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  getGoodsByCategory,
  useLanguage,
  usePreviewModal,
} from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import type { GoodCategoryId, ImageAsset } from "@/types/pulso";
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
    if (item.backAsset && !seen.has(item.backAsset.src)) {
      seen.add(item.backAsset.src);
      unique.push(item.backAsset);
    }
  }
  return unique;
})();

export function GoodsGalleryClient() {
  const { t } = useLanguage();
  const { openGood } = usePreviewModal();
  const [selectedCategory, setSelectedCategory] =
    useState<GoodCategoryId>("all");
  const [expandedAll, setExpandedAll] = useState(false);
  const [shouldPrewarm, setShouldPrewarm] = useState(false);
  const filtersRef = useRef<HTMLDivElement | null>(null);
  const { goods } = pulsoContent;

  // Defer prewarming until the visitor scrolls near #goods so initial 4G QR load stays ~35 KB
  useEffect(() => {
    if (shouldPrewarm || typeof window === "undefined") return;
    // No precargar nada extra con ahorro de datos o conexión muy lenta.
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

  const isFeaturedOnly = selectedCategory === "all" && !expandedAll;

  const displayedItems = useMemo(
    () => getGoodsByCategory(selectedCategory, isFeaturedOnly),
    [selectedCategory, isFeaturedOnly],
  );

  const swipeStart = useRef<{ x: number; y: number } | null>(null);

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
        {displayedItems.map((item, displayedIndex) => (
          <button
            key={item.id}
            type="button"
            className="item"
            onClick={() =>
              openGood(selectedCategory, displayedIndex, isFeaturedOnly)
            }
          >
            <GoodArtCard item={item} sizes={GALLERY_IMAGE_SIZES} />
            <b>{t(item.name)}</b>
          </button>
        ))}
      </div>

      {selectedCategory === "all" && (
        <div className="more-wrap">
          <button
            type="button"
            className="more-btn"
            onClick={() => {
              setShouldPrewarm(true);
              setExpandedAll((prev) => !prev);
            }}
          >
            {t(expandedAll ? goods.collapseAllLabel : goods.expandAllLabel)}
          </button>
        </div>
      )}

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
