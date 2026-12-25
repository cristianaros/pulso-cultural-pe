"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  getGoodsByCategory,
  useLanguage,
  usePreviewModal,
} from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import type { GoodCategoryId } from "@/types/pulso";
import { GoodArtCard } from "@/components/ui/GoodArtCard";

export function GoodsGalleryClient() {
  const { t } = useLanguage();
  const { openGood } = usePreviewModal();
  const [selectedCategory, setSelectedCategory] =
    useState<GoodCategoryId>("all");
  const filtersRef = useRef<HTMLDivElement | null>(null);
  const { goods } = pulsoContent;

  const visibleGoods = useMemo(
    () => getGoodsByCategory(selectedCategory),
    [selectedCategory]
  );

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
        {visibleGoods.map((item, idxInList) => (
          <button
            key={item.id}
            type="button"
            className="item"
            onClick={() => openGood(selectedCategory, idxInList)}
          >
            <GoodArtCard item={item} />
            <b>{t(item.name)}</b>
          </button>
        ))}
      </div>

      <Image
        src="/assets/stickers/sticker-back.webp"
        width={760}
        height={692}
        loading="eager"
        sizes="(max-width: 760px) 44vw, 400px"
        quality={90}
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 0,
          height: 0,
          opacity: 0,
          pointerEvents: "none",
        }}
      />
    </>
  );
}
