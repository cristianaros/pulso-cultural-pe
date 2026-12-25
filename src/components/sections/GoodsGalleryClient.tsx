"use client";

import React, { useMemo, useRef, useState } from "react";
import { useLanguage, usePreviewModal } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import { GoodArtCard } from "@/components/ui/GoodArtCard";

export function GoodsGalleryClient() {
  const { t } = useLanguage();
  const { openGood } = usePreviewModal();
  const [selectedCategory, setSelectedCategory] = useState<number>(-1);
  const filtersRef = useRef<HTMLDivElement | null>(null);
  const { goods } = pulsoContent;

  const filterLabels = useMemo(
    () => [t(goods.allFilter), ...goods.items.map((item) => t(item.name))],
    [goods, t]
  );

  const visibleGoods = useMemo(
    () =>
      goods.items
        .map((item, index) => ({ item, index }))
        .filter(
          ({ index }) => selectedCategory === -1 || selectedCategory === index
        ),
    [goods.items, selectedCategory]
  );

  const handleSelectFilter = (categoryIndex: number, buttonIndex: number) => {
    setSelectedCategory(categoryIndex);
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
        {filterLabels.map((label, btnIdx) => {
          const catValue = btnIdx - 1;
          return (
            <button
              key={btnIdx}
              type="button"
              aria-pressed={catValue === selectedCategory}
              onClick={() => handleSelectFilter(catValue, btnIdx)}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div id="gallery">
        {visibleGoods.map(({ item, index }) => (
          <button
            key={item.id}
            type="button"
            className="item"
            onClick={() => openGood(index)}
          >
            <GoodArtCard item={item} />
            <b>{t(item.name)}</b>
          </button>
        ))}
      </div>
    </>
  );
}
