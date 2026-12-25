"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent } from "@/data/pulsoContent";
import { AndeanDivider, AndeanStarMotif } from "@/components/ui/FolkOrnaments";

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sectionIds = pulsoContent.nav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          {/* Mini Logo PULSO */}
          <a href="#home" id="header-brand-link" className="brand-link" aria-label="PULSO Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pulsoContent.brand.logoPath}
              alt={pulsoContent.brand.name}
              className="brand-logo-mini"
            />
          </a>

          {/* Navegación de Escritorio */}
          <nav className="desktop-nav" aria-label="Primary Navigation">
            {pulsoContent.nav.map((item) => (
              <a
                key={item.id}
                id={`desktop-nav-${item.id}`}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? "is-active" : ""}`}
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          {/* Controles derechos: Switch JA / ES siempre visible + Botón Menú Móvil */}
          <div className="header-controls">
            <div className="lang-switch" role="group" aria-label="Language Selector">
              <button
                type="button"
                id="lang-switch-ja"
                onClick={() => setLang("ja")}
                className={`lang-btn ${lang === "ja" ? "is-active" : ""}`}
                aria-pressed={lang === "ja"}
              >
                日本語
              </button>
              <button
                type="button"
                id="lang-switch-es"
                onClick={() => setLang("es")}
                className={`lang-btn ${lang === "es" ? "is-active" : ""}`}
                aria-pressed={lang === "es"}
              >
                ES
              </button>
            </div>

            <button
              type="button"
              id="mobile-menu-open-btn"
              className="menu-toggle-btn"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={t(pulsoContent.ui.menuOpen)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7H20M4 12H20M4 17H14"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Menú Desplegable Móvil (Estilo Noche Andina con Cenefa) */}
      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          id="mobile-navigation-drawer"
        >
          <div
            className="mobile-drawer theme-indigo"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: "0.9rem",
                  borderBottom: "1px solid rgba(250, 242, 228, 0.14)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <AndeanStarMotif size={18} />
                  <span
                    className="font-display"
                    style={{
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      fontSize: "0.95rem",
                      color: "#FAF2E4",
                    }}
                  >
                    PULSO · {t(pulsoContent.brand.exhibitionSubtitle)}
                  </span>
                </div>
                <button
                  type="button"
                  id="mobile-menu-close-btn"
                  onClick={() => setDrawerOpen(false)}
                  className="lightbox-icon-btn"
                  style={{ minWidth: "38px", minHeight: "38px" }}
                  aria-label={t(pulsoContent.ui.menuClose)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M6 6L18 18M18 6L6 18"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <ul className="mobile-nav-list">
                {pulsoContent.nav.map((item) => (
                  <li key={item.id}>
                    <a
                      id={`mobile-nav-${item.id}`}
                      href={`#${item.id}`}
                      onClick={() => setDrawerOpen(false)}
                      className={`mobile-nav-item ${
                        activeSection === item.id ? "is-active" : ""
                      }`}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span
                          className="font-display"
                          style={{
                            fontSize: "0.76rem",
                            fontWeight: 800,
                            color: "#F7C927",
                            letterSpacing: "0.1em",
                          }}
                        >
                          {item.num}
                        </span>
                        <span
                          className="font-display"
                          style={{ fontWeight: 800, fontSize: "0.98rem", letterSpacing: "0.06em" }}
                        >
                          {t(item.label)}
                        </span>
                      </span>
                      <span style={{ color: "#F7C927", fontSize: "0.9rem" }}>→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: "1.5rem" }}>
              <div style={{ borderRadius: "10px", overflow: "hidden", marginBottom: "0.9rem" }}>
                <AndeanDivider variant="zigzag" />
              </div>
              <div style={{ fontSize: "0.8rem", color: "#CBD2EA", lineHeight: 1.5 }}>
                <div style={{ fontWeight: 800, color: "#F7C927" }}>
                  {t(pulsoContent.home.datesShort)} · {pulsoContent.home.hoursShort}
                </div>
                <div>{t(pulsoContent.home.venueShort)}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
