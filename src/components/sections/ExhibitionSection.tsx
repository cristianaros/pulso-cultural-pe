"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent } from "@/data/pulsoContent";
import { SectionPill } from "@/components/ui/FolkOrnaments";
import { Reveal } from "@/components/ui/Reveal";

export function ExhibitionSection() {
  const { t } = useLanguage();
  const { exhibition } = pulsoContent;

  return (
    <section id="exhibition" className="section-cream">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-index">07 · EXHIBITION</span>
            <SectionPill>{t(exhibition.pill)}</SectionPill>
            <h2 className="section-title">{t(exhibition.title)}</h2>
            <p className="section-lead">{t(exhibition.lead)}</p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="exhibition-panel">
            {/* Detalles de Fechas, Horario, Sede y Acceso */}
            <div className="info-list">
              <div className="info-row">
                <span className="info-label">{t(exhibition.labels.event)}</span>
                <strong style={{ fontSize: "1.08rem" }}>{t(exhibition.eventName)}</strong>
              </div>

              <div className="info-row">
                <span className="info-label">{t(exhibition.labels.dates)}</span>
                <strong className="font-display" style={{ fontSize: "1.18rem" }}>
                  {t(exhibition.datesFull)}
                </strong>
              </div>

              <div className="info-row">
                <span className="info-label">{t(exhibition.labels.hours)}</span>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem" }}>
                  <strong className="font-display" style={{ fontSize: "1.15rem" }}>
                    {t(exhibition.hoursFull)}
                  </strong>
                  <span className="hero-free-pill">{t(pulsoContent.home.admissionBadge)}</span>
                </div>
                <span style={{ fontSize: "0.86rem", color: "var(--ink-muted-cream)" }}>
                  {t(exhibition.admissionFull)}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">{t(exhibition.labels.venue)}</span>
                <strong style={{ fontSize: "1.04rem" }}>{t(exhibition.venueName)}</strong>
                <span style={{ fontSize: "0.9rem", color: "var(--ink-muted-cream)" }}>
                  {t(exhibition.address)}
                </span>
              </div>

              <div className="info-row">
                <span className="info-label">{t(exhibition.labels.access)}</span>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                    fontSize: "0.92rem",
                  }}
                >
                  {exhibition.accessList.map((line, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.45rem" }}>
                      <span style={{ color: "var(--pulso-red)", fontWeight: 800 }}>•</span>
                      <span>{t(line)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Mapa Interactivo + Botón Directo a Google Maps para Celulares */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="map-frame-box">
                <iframe
                  title={t(exhibition.venueName)}
                  src={exhibition.googleMapsEmbedUrl}
                  className="map-iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <a
                id="exhibition-open-google-maps"
                href={exhibition.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-red"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C7.58 2 4 5.58 4 10C4 15.25 12 22 12 22C12 22 20 15.25 20 10C20 5.58 16.42 2 12 2ZM12 12.8C10.45 12.8 9.2 11.55 9.2 10C9.2 8.45 10.45 7.2 12 7.2C13.55 7.2 14.8 8.45 14.8 10C14.8 11.55 13.55 12.8 12 12.8Z" />
                </svg>
                <span>{t(exhibition.openMapsCta)}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
