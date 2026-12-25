"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent } from "@/data/pulsoContent";
import {
  SectionPill,
  AndeanStarMotif,
  FolkFlowerMotif,
} from "@/components/ui/FolkOrnaments";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  const { t } = useLanguage();
  const { about } = pulsoContent;

  return (
    <section id="about" className="section-indigo theme-indigo">
      {/* Estrellas decorativas sutiles en el fondo nocturno */}
      <div
        style={{
          position: "absolute",
          top: "2.2rem",
          left: "6%",
          pointerEvents: "none",
          opacity: 0.75,
        }}
      >
        <AndeanStarMotif size={22} />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          right: "7%",
          pointerEvents: "none",
          opacity: 0.8,
        }}
      >
        <FolkFlowerMotif size={36} />
      </div>

      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-index" style={{ color: "#F7C927" }}>
              02 · ABOUT
            </span>
            <SectionPill tone="gold">{t(about.pill)}</SectionPill>
            <h2 className="section-title">{t(about.title)}</h2>
            <p className="section-lead">{t(about.lead)}</p>
          </div>
        </Reveal>

        {/* Dos tarjetas principales: ¿Qué es PULSO? + Concepto (de la Lámina 4) */}
        <div className="about-grid">
          <Reveal delayMs={60}>
            <article className="about-card" style={{ height: "100%" }}>
              <span className="pill-badge" style={{ marginBottom: "1rem" }}>
                {t(about.whatIsPulso.badge)}
              </span>
              <h3
                className="font-display"
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 800,
                  color: "#F7C927",
                  marginBottom: "0.7rem",
                }}
              >
                {t(about.whatIsPulso.heading)}
              </h3>
              <p style={{ color: "var(--ink-on-indigo)", fontSize: "0.97rem" }}>
                {t(about.whatIsPulso.body)}
              </p>
            </article>
          </Reveal>

          <Reveal delayMs={140}>
            <article className="about-card" style={{ height: "100%" }}>
              <span className="pill-badge" style={{ marginBottom: "1rem" }}>
                {t(about.concept.badge)}
              </span>
              <h3
                className="font-display"
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 800,
                  color: "#F7C927",
                  marginBottom: "0.7rem",
                }}
              >
                {t(about.concept.heading)}
              </h3>
              <p style={{ color: "var(--ink-on-indigo)", fontSize: "0.97rem" }}>
                {t(about.concept.body)}
              </p>
            </article>
          </Reveal>
        </div>

        {/* Tres Pilares del Proyecto */}
        <div className="pillars-grid">
          {about.pillars.map((pillar, idx) => (
            <Reveal key={pillar.num} delayMs={100 + idx * 80}>
              <div className="pillar-item" style={{ height: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "#F7C927",
                    fontWeight: 800,
                    fontSize: "0.8rem",
                    letterSpacing: "0.1em",
                  }}
                >
                  <AndeanStarMotif size={15} />
                  <span>PILLAR {pillar.num}</span>
                </div>
                <h3 style={{ fontSize: "1.06rem", fontWeight: 800 }}>
                  {t(pillar.title)}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--ink-muted-indigo)" }}>
                  {t(pillar.text)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
