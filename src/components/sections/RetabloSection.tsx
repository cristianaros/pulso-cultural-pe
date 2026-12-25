"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent } from "@/data/pulsoContent";
import {
  SectionPill,
  AndeanStarMotif,
  FolkFlowerMotif,
} from "@/components/ui/FolkOrnaments";
import { Reveal } from "@/components/ui/Reveal";
import type { LightboxSlide } from "@/components/ui/LightboxModal";

interface RetabloSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number) => void;
}

export function RetabloSection({ onOpenLightbox }: RetabloSectionProps) {
  const { t } = useLanguage();
  const { retablo } = pulsoContent;
  const [selectedIdx, setSelectedIdx] = useState(0);

  const slides: LightboxSlide[] = retablo.photos.map((p) => ({
    src: p.image,
    title: t(p.title),
    subtitle: "RETABLO AYACUCHANO",
    description: t(p.caption),
  }));

  const currentPhoto = retablo.photos[selectedIdx] ?? retablo.photos[0];

  return (
    <section id="retablo" className="section-indigo theme-indigo">
      <div
        style={{
          position: "absolute",
          top: "2rem",
          right: "8%",
          pointerEvents: "none",
        }}
      >
        <AndeanStarMotif size={26} />
      </div>

      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-index" style={{ color: "#F7C927" }}>
              04 · RETABLO
            </span>
            <SectionPill tone="gold">{t(retablo.pill)}</SectionPill>
            <h2 className="section-title">{t(retablo.title)}</h2>
          </div>
        </Reveal>

        <div className="retablo-showcase">
          {/* Escenario Fotográfico Interactivo con Marco Rojo Retablo */}
          <Reveal delayMs={60}>
            <div className="retablo-frame">
              <div
                id="retablo-main-photo-trigger"
                className="retablo-main-photo"
                role="button"
                tabIndex={0}
                onClick={() => onOpenLightbox(slides, selectedIdx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenLightbox(slides, selectedIdx);
                  }
                }}
                aria-label={`${t(currentPhoto.title)} — ${t(pulsoContent.ui.tapToZoom)}`}
              >
                <Image
                  src={currentPhoto.image}
                  alt={t(currentPhoto.title)}
                  fill
                  loading="eager"
                  sizes="(max-width: 880px) 92vw, 560px"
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

              {/* Pie de la fotografía seleccionada */}
              <div
                style={{
                  padding: "0.75rem 0.45rem 0.25rem",
                  color: "#FAF2E4",
                  fontSize: "0.86rem",
                }}
              >
                <strong style={{ color: "#F7C927" }}>{t(currentPhoto.title)}：</strong>
                <span>{t(currentPhoto.caption)}</span>
              </div>

              {/* Miniaturas para alternar entre pieza completa, detalle y proceso */}
              <div className="retablo-thumbs" role="tablist" aria-label="Retablo Photographs">
                {retablo.photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    id={`retablo-thumb-${photo.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selectedIdx === idx}
                    className={`retablo-thumb-btn ${selectedIdx === idx ? "is-selected" : ""}`}
                    onClick={() => setSelectedIdx(idx)}
                  >
                    <Image
                      src={photo.image}
                      alt={t(photo.title)}
                      fill
                      loading="eager"
                      sizes="180px"
                      style={{ objectFit: "cover" }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Explicación Cultural y de Elaboración Artesanal */}
          <Reveal delayMs={140}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}>
              <article className="about-card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "0.85rem",
                  }}
                >
                  <span className="pill-badge">{t(retablo.whatIsBadge)}</span>
                  <FolkFlowerMotif size={26} />
                </div>
                <p style={{ fontSize: "0.97rem", color: "#FAF2E4" }}>
                  {t(retablo.explanation)}
                </p>
              </article>

              <article
                className="about-card"
                style={{ borderColor: "var(--border-indigo-strong)" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.6rem",
                  }}
                >
                  <AndeanStarMotif size={18} />
                  <h3
                    className="font-display"
                    style={{ fontSize: "1.2rem", fontWeight: 800, color: "#F7C927" }}
                  >
                    {t(retablo.myPieceTitle)}
                  </h3>
                </div>
                <p style={{ fontSize: "0.95rem", color: "var(--ink-muted-indigo)" }}>
                  {t(retablo.myPieceBody)}
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
