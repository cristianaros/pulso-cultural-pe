"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent } from "@/data/pulsoContent";
import { SectionPill } from "@/components/ui/FolkOrnaments";
import { Reveal } from "@/components/ui/Reveal";
import type { LightboxSlide } from "@/components/ui/LightboxModal";

interface CultureSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number) => void;
}

export function CultureSection({ onOpenLightbox }: CultureSectionProps) {
  const { t } = useLanguage();
  const { culture } = pulsoContent;

  const slides: LightboxSlide[] = culture.items.map((item) => ({
    src: item.image,
    title: t(item.title),
    subtitle: t(item.regionTag),
    description: t(item.detail),
  }));

  return (
    <section id="culture" className="section-cream">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-index">03 · CULTURE</span>
            <SectionPill>{t(culture.pill)}</SectionPill>
            <h2 className="section-title">{t(culture.title)}</h2>
            <p className="section-lead">{t(culture.lead)}</p>
          </div>
        </Reveal>

        <div className="culture-grid">
          {culture.items.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className="culture-card" style={{ height: "100%" }}>
                <div
                  id={`culture-card-zoom-${item.id}`}
                  className="culture-img-box"
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenLightbox(slides, idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenLightbox(slides, idx);
                    }
                  }}
                  aria-label={`${t(item.title)} — ${t(pulsoContent.ui.tapToZoom)}`}
                >
                  <Image
                    src={item.image}
                    alt={t(item.title)}
                    fill
                    loading="eager"
                    sizes="(max-width: 560px) 92vw, (max-width: 960px) 46vw, 350px"
                    style={{ objectFit: "cover" }}
                  />
                  <span className="zoom-chip">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
                      <path
                        d="M16.5 16.5L21 21"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                    {t(pulsoContent.ui.tapToZoom)}
                  </span>
                </div>

                <div className="culture-body">
                  <span className="culture-region-tag">{t(item.regionTag)}</span>
                  <h3
                    className="font-display"
                    style={{ fontSize: "1.14rem", fontWeight: 800, lineHeight: 1.3 }}
                  >
                    {t(item.title)}
                  </h3>
                  <p style={{ fontSize: "0.91rem", color: "var(--ink-muted-cream)" }}>
                    {t(item.summary)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
