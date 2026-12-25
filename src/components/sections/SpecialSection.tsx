"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent } from "@/data/pulsoContent";
import { SectionPill, AndeanStarMotif } from "@/components/ui/FolkOrnaments";
import { Reveal } from "@/components/ui/Reveal";
import type { LightboxSlide } from "@/components/ui/LightboxModal";

interface SpecialSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number) => void;
}

export function SpecialSection({ onOpenLightbox }: SpecialSectionProps) {
  const { t } = useLanguage();
  const { special } = pulsoContent;

  const slides: LightboxSlide[] = special.tickets.map((ticket) => ({
    src: ticket.image,
    title: `${ticket.numberLabel} · ${t(ticket.title)}`,
    subtitle: t(ticket.themeTag),
    description: `${t(ticket.description)} (${t(ticket.symbolism)})`,
  }));

  return (
    <section id="special" className="section-indigo theme-indigo">
      <div
        style={{
          position: "absolute",
          top: "2.4rem",
          left: "8%",
          pointerEvents: "none",
        }}
      >
        <AndeanStarMotif size={22} />
      </div>

      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-index" style={{ color: "#F7C927" }}>
              06 · SPECIAL
            </span>
            <SectionPill tone="gold">{t(special.pill)}</SectionPill>
            <h2 className="section-title">{t(special.title)}</h2>
            <p className="section-lead">{t(special.lead)}</p>
          </div>
        </Reveal>

        <div className="tickets-grid">
          {special.tickets.map((ticket, idx) => (
            <Reveal key={ticket.id} delayMs={idx * 90}>
              <article
                id={`special-ticket-${ticket.id}`}
                className="ticket-card"
                role="button"
                tabIndex={0}
                onClick={() => onOpenLightbox(slides, idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenLightbox(slides, idx);
                  }
                }}
                style={{ height: "100%" }}
                aria-label={`${ticket.numberLabel} ${t(ticket.title)} — ${t(
                  pulsoContent.ui.tapToZoom
                )}`}
              >
                {/* Arte ilustrado del ticket */}
                <div className="ticket-art-wrap">
                  <Image
                    src={ticket.image}
                    alt={t(ticket.title)}
                    fill
                    loading="eager"
                    sizes="(max-width: 900px) 92vw, 350px"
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

                {/* Línea de corte troquelada con muescas laterales */}
                <div className="ticket-perforation" aria-hidden="true">
                  <div className="ticket-perf-line" />
                </div>

                {/* Talón informativo del ticket */}
                <div className="ticket-stub">
                  <div className="ticket-serial-row">
                    <span>{ticket.numberLabel}</span>
                    <span>PULSO 2027</span>
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "var(--cobalt-blue)",
                    }}
                  >
                    {t(ticket.themeTag)}
                  </div>
                  <h3
                    className="font-display"
                    style={{ fontSize: "1.16rem", fontWeight: 800, lineHeight: 1.3 }}
                  >
                    {t(ticket.title)}
                  </h3>
                  <p style={{ fontSize: "0.88rem", color: "var(--ink-muted-cream)" }}>
                    {t(ticket.description)}
                  </p>
                  <div
                    style={{
                      marginTop: "auto",
                      paddingTop: "0.55rem",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      color: "var(--botanical-green)",
                    }}
                  >
                    {t(ticket.symbolism)}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
