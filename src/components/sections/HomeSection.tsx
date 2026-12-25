"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent } from "@/data/pulsoContent";
import {
  SteppedCorner,
  HummingbirdBadge,
  FolkFlowerMotif,
} from "@/components/ui/FolkOrnaments";
import type { LightboxSlide } from "@/components/ui/LightboxModal";

interface HomeSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number) => void;
}

export function HomeSection({ onOpenLightbox }: HomeSectionProps) {
  const { t } = useLanguage();

  const handleZoomHero = () => {
    onOpenLightbox(
      [
        {
          src: pulsoContent.home.heroIllustration,
          title: `${pulsoContent.brand.name} — ${t(pulsoContent.brand.exhibitionSubtitle)}`,
          subtitle: t(pulsoContent.brand.tagline),
          description: t(pulsoContent.home.heroIllustrationAlt),
        },
      ],
      0
    );
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-poster-frame">
        {/* Esquineros escalonados andinos inspirados en el póster 3 y lámina 4 */}
        <SteppedCorner className="hero-corner hero-corner-tl" />
        <SteppedCorner className="hero-corner hero-corner-tr" />

        {/* Motivos decorativos flotantes con movimiento sutil */}
        <div
          style={{
            position: "absolute",
            top: "4.6rem",
            right: "1.4rem",
            zIndex: 3,
            pointerEvents: "none",
          }}
        >
          <HummingbirdBadge />
        </div>
        <div
          style={{
            position: "absolute",
            top: "5.4rem",
            left: "1.3rem",
            zIndex: 3,
            pointerEvents: "none",
          }}
        >
          <FolkFlowerMotif size={30} />
        </div>

        {/* Marca principal PULSO + Lema */}
        <div className="hero-top-brand">
          <div className="hero-sub" style={{ marginBottom: "0.35rem" }}>
            {t(pulsoContent.brand.exhibitionSubtitle)}
          </div>

          <h1 style={{ margin: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pulsoContent.brand.logoPath}
              alt={`${pulsoContent.brand.name} — ${t(pulsoContent.brand.exhibitionSubtitle)}`}
              className="hero-logo"
            />
          </h1>

          <p className="hero-tagline font-poetic">{t(pulsoContent.brand.tagline)}</p>
          <p
            style={{
              fontSize: "0.82rem",
              color: "var(--ink-muted-cream)",
              fontWeight: 600,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.2rem 0.5rem",
            }}
          >
            {t(pulsoContent.home.highlightsLine)
              .split("｜")
              .map((part, i, arr) => (
                <React.Fragment key={i}>
                  <span style={{ whiteSpace: "nowrap" }}>{part.trim()}</span>
                  {i < arr.length - 1 && (
                    <span aria-hidden="true" style={{ opacity: 0.45 }}>
                      ｜
                    </span>
                  )}
                </React.Fragment>
              ))}
          </p>
        </div>

        {/* Ilustración Principal Ampliable */}
        <div
          id="hero-illustration-trigger"
          className="hero-visual-stage"
          onClick={handleZoomHero}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleZoomHero();
            }
          }}
          aria-label={t(pulsoContent.ui.tapToZoom)}
        >
          <Image
            src={pulsoContent.home.heroIllustration}
            alt={t(pulsoContent.home.heroIllustrationAlt)}
            fill
            priority
            sizes="(max-width: 768px) 94vw, 820px"
            style={{ objectFit: "cover" }}
          />
          <span className="zoom-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
              <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            {t(pulsoContent.ui.tapToZoom)}
          </span>
        </div>

        {/* Barra Resumen de la Exhibición (Fechas, Horario, Entrada Gratuita, Sede y CTA) */}
        <div className="hero-info-bar theme-indigo">
          <div>
            <div className="hero-dates-row">
              <span className="hero-date-big">{t(pulsoContent.home.datesShort)}</span>
              <span className="hero-free-pill">{t(pulsoContent.home.admissionBadge)}</span>
            </div>
            <div
              style={{
                fontSize: "0.95rem",
                fontWeight: 700,
                color: "#FAF2E4",
                marginTop: "0.25rem",
              }}
            >
              {pulsoContent.home.hoursShort}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "0.45rem" }}>
            <span style={{ color: "var(--pulso-red)", flexShrink: 0, marginTop: "2px" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C7.58 2 4 5.58 4 10C4 15.25 12 22 12 22C12 22 20 15.25 20 10C20 5.58 16.42 2 12 2ZM12 12.8C10.45 12.8 9.2 11.55 9.2 10C9.2 8.45 10.45 7.2 12 7.2C13.55 7.2 14.8 8.45 14.8 10C14.8 11.55 13.55 12.8 12 12.8Z" />
              </svg>
            </span>
            <span style={{ fontSize: "0.92rem", fontWeight: 700, lineHeight: 1.45 }}>
              {t(pulsoContent.home.venueShort)}
            </span>
          </div>

          <a href="#exhibition" id="hero-cta-exhibition" className="cta-btn-primary">
            {t(pulsoContent.home.ctaAccess)}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
