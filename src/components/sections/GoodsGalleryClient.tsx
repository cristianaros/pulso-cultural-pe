"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  getGoodsByCategory,
  useLanguage,
  usePreviewModal,
} from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import type { GoodCategoryId, ImageAsset } from "@/types/pulso";
import { GoodArtCard } from "@/components/ui/GoodArtCard";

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
  const filtersRef = useRef<HTMLDivElement | null>(null);
  const { goods } = pulsoContent;

  const categoryList = useMemo(
    () => getGoodsByCategory(selectedCategory),
    [selectedCategory]
  );

  const displayedEntries = useMemo(() => {
    const withIndices = categoryList.map((item, idxInCategory) => ({
      item,
      idxInCategory,
    }));
    if (selectedCategory === "all" && !expandedAll) {
      return withIndices.filter(({ item }) => item.featuredInAll);
    }
    return withIndices;
  }, [categoryList, selectedCategory, expandedAll]);

  const handleSelectFilter = (
    categoryId: GoodCategoryId,
    buttonIndex: number
  ) => {
    setSelectedCategory(categoryId);
    requestAnimationFrame(() => {
      const btn = filtersRef.current?.children[buttonIndex] as
        | HTMLButtonElement
        | undefined;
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

      <div id="gallery">
        {displayedEntries.map(({ item, idxInCategory }) => (
          <button
            key={item.id}
            type="button"
            className="item"
            onClick={() => openGood(selectedCategory, idxInCategory)}
          >
            <GoodArtCard item={item} />
            <b>{t(item.name)}</b>
          </button>
        ))}
      </div>

      {selectedCategory === "all" && (
        <div className="more-wrap">
          <button
            type="button"
            className="more-btn"
            onClick={() => setExpandedAll((prev) => !prev)}
          >
            {t(expandedAll ? goods.collapseAllLabel : goods.expandAllLabel)}
          </button>
        </div>
      )}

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
            sizes="(max-width: 760px) 44vw, 400px"
            quality={90}
            alt=""
          />
        ))}
      </div>
    </>
  );
}
