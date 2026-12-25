"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent } from "@/data/pulsoContent";

export interface LightboxSlide {
  src: string;
  title: string;
  subtitle?: string;
  description?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const { t } = useLanguage();
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;

  const goPrev = useCallback(() => {
    if (activeIndex === null || slides.length <= 1) return;
    onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
  }, [activeIndex, slides.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null || slides.length <= 1) return;
    onChangeIndex((activeIndex + 1) % slides.length);
  }, [activeIndex, slides.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  if (!isOpen || activeIndex === null) return null;

  const current = slides[activeIndex];
  const hasMultiple = slides.length > 1;

  return (
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      {/* Barra superior con contador y botón de cierre táctil */}
      <div className="lightbox-topbar" onClick={(e) => e.stopPropagation()}>
        <span
          style={{
            fontSize: "0.82rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            opacity: 0.85,
          }}
        >
          {hasMultiple ? `${activeIndex + 1} / ${slides.length}` : "PULSO"}
        </span>
        <button
          type="button"
          id="lightbox-close-button"
          className="lightbox-icon-btn"
          onClick={onClose}
          aria-label={t(pulsoContent.ui.closeLightbox)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Imagen central ampliada + controles anterior / siguiente */}
      <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
        {hasMultiple && (
          <button
            type="button"
            id="lightbox-prev-button"
            className="lightbox-icon-btn"
            onClick={goPrev}
            aria-label={t(pulsoContent.ui.prevImage)}
            style={{ position: "absolute", left: "0.25rem", zIndex: 5 }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        <div className="lightbox-img-container">
          <Image
            src={current.src}
            alt={current.title}
            fill
            sizes="(max-width: 768px) 96vw, 920px"
            style={{ objectFit: "contain" }}
            priority
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            id="lightbox-next-button"
            className="lightbox-icon-btn"
            onClick={goNext}
            aria-label={t(pulsoContent.ui.nextImage)}
            style={{ position: "absolute", right: "0.25rem", zIndex: 5 }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Pie de foto bilingüe */}
      <div className="lightbox-caption-box" onClick={(e) => e.stopPropagation()}>
        {current.subtitle && (
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: "#F7C927",
              marginBottom: "0.2rem",
              textTransform: "uppercase",
            }}
          >
            {current.subtitle}
          </div>
        )}
        <h3 style={{ fontSize: "1.05rem", fontWeight: 800, marginBottom: "0.25rem" }}>
          {current.title}
        </h3>
        {current.description && (
          <p style={{ fontSize: "0.88rem", color: "#CBD2EA", lineHeight: 1.55 }}>
            {current.description}
          </p>
        )}
      </div>
    </div>
  );
}
