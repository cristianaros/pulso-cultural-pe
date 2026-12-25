"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent, type GoodsCategoryId } from "@/data/pulsoContent";
import { SectionPill } from "@/components/ui/FolkOrnaments";
import { Reveal } from "@/components/ui/Reveal";
import type { LightboxSlide } from "@/components/ui/LightboxModal";

interface GoodsSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number) => void;
}

export function GoodsSection({ onOpenLightbox }: GoodsSectionProps) {
  const { t } = useLanguage();
  const { goods } = pulsoContent;
  const [activeCategory, setActiveCategory] = useState<GoodsCategoryId>("all");

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return goods.items;
    return goods.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, goods.items]);

  const slides: LightboxSlide[] = filteredItems.map((item) => ({
    src: item.image,
    title: t(item.title),
    subtitle: `${t(item.categoryBadge)} · ${t(item.spec)}`,
    description: t(item.description),
  }));

  const getCategoryCount = (catId: GoodsCategoryId) => {
    if (catId === "all") return goods.items.length;
    return goods.items.filter((item) => item.category === catId).length;
  };

  return (
    <section id="goods" className="section-cream">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-index">05 · GOODS</span>
            <SectionPill>{t(goods.pill)}</SectionPill>
            <h2 className="section-title">{t(goods.title)}</h2>
            <p className="section-lead">{t(goods.lead)}</p>
          </div>
        </Reveal>

        {/* Barra de Filtros por Categoría adaptable al pulgar en celulares */}
        <Reveal delayMs={50}>
          <div
            className="filter-scroll-bar"
            role="tablist"
            aria-label="Goods Category Filter"
          >
            {goods.categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              const count = getCategoryCount(cat.id);
              return (
                <button
                  key={cat.id}
                  id={`goods-filter-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`filter-pill ${isSelected ? "is-active" : ""}`}
                >
                  <span>{t(cat.label)}</span>
                  <span
                    style={{
                      fontSize: "0.73rem",
                      opacity: isSelected ? 0.92 : 0.6,
                      padding: "0.06rem 0.42rem",
                      borderRadius: "999px",
                      backgroundColor: isSelected
                        ? "rgba(250, 242, 228, 0.2)"
                        : "rgba(26, 34, 68, 0.08)",
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grilla Filtrada de Productos Originales */}
        <div className="goods-grid">
          {filteredItems.map((item, idx) => (
            <button
              key={`${activeCategory}-${item.id}`}
              id={`good-item-card-${item.id}`}
              type="button"
              className="good-card"
              onClick={() => onOpenLightbox(slides, idx)}
              aria-label={`${t(item.title)} — ${t(pulsoContent.ui.tapToZoom)}`}
            >
              <div className="good-img-wrap">
                <Image
                  src={item.image}
                  alt={t(item.title)}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 47vw, 350px"
                  style={{ objectFit: "cover" }}
                />
                <span className="zoom-chip">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
                    <path
                      d="M16.5 16.5L21 21"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>

              <div className="good-info">
                <span className="culture-region-tag">{t(item.categoryBadge)}</span>
                <h3
                  className="font-display"
                  style={{
                    fontSize: "clamp(0.92rem, 2.4vw, 1.08rem)",
                    fontWeight: 800,
                    lineHeight: 1.32,
                    color: "var(--ink-on-cream)",
                  }}
                >
                  {t(item.title)}
                </h3>
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "var(--ink-muted-cream)",
                  }}
                >
                  {t(item.spec)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
