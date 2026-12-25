"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { pulsoContent } from "@/data/pulsoContent";
import { AndeanDivider, FolkFlowerMotif } from "@/components/ui/FolkOrnaments";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      className="theme-indigo"
      style={{
        backgroundColor: "var(--bg-indigo-deep)",
        color: "var(--ink-on-indigo)",
      }}
    >
      <AndeanDivider variant="zigzag" />
      <div
        className="container"
        style={{
          padding: "2.75rem 1.25rem 2.5rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <FolkFlowerMotif size={24} />
          <span
            className="font-display"
            style={{
              fontSize: "1.6rem",
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: "#FAF2E4",
            }}
          >
            {pulsoContent.brand.name}
          </span>
          <FolkFlowerMotif size={24} />
        </div>

        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--ink-muted-indigo)",
            maxWidth: "540px",
          }}
        >
          {t(pulsoContent.footer.graduationNote)}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.5rem 1.1rem",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.07em",
            marginTop: "0.25rem",
          }}
        >
          {pulsoContent.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{ color: "#F7C927", padding: "0.2rem 0.3rem" }}
            >
              {t(item.label)}
            </a>
          ))}
        </div>

        <a
          href="#home"
          id="footer-back-to-top"
          style={{
            marginTop: "0.5rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            padding: "0.48rem 1.1rem",
            borderRadius: "999px",
            border: "1px solid rgba(250, 242, 228, 0.22)",
            fontSize: "0.8rem",
            fontWeight: 700,
            color: "#FAF2E4",
          }}
        >
          ↑ {t(pulsoContent.ui.backToTop)}
        </a>

        <div
          style={{
            fontSize: "0.75rem",
            opacity: 0.55,
            marginTop: "0.5rem",
          }}
        >
          {pulsoContent.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
