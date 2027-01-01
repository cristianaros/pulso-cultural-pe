"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";

const SECTION_IDS = pulsoContent.header.nav.map((link) => link.href.slice(1));

export function Header() {
  const { locale, toggleLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const { header } = pulsoContent;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        document.getElementById("menu")?.focus();
        setMenuOpen(false);
      }
    };
    document.querySelector<HTMLElement>("#nav a")?.focus({ preventScroll: true });
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const updateActive = () => {
      if (window.scrollY < 160) {
        setActiveHref(null);
        return;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        setActiveHref("#visit");
        return;
      }
      const headerHeight = document.querySelector("header")!.offsetHeight;
      let current: string | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= headerHeight + 80) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [locale]);

  return (
    <header onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
    }}>
      <a onClick={() => setMenuOpen(false)} href="#top" aria-label={t(header.logoAria)}>
        <Image
          src={header.logo.src}
          width={header.logo.width}
          height={header.logo.height}
          unoptimized={header.logo.unoptimized}
          loading="eager"
          alt="PULSO"
        />
      </a>

      <nav
        id="nav"
        className={menuOpen ? "open" : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {header.nav.map((link) => {
          const isActive = activeHref === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              className={isActive ? "active" : undefined}
              aria-current={isActive ? "location" : undefined}
            >
              <span className="nav-num" aria-hidden="true">
                {link.number}
              </span>
              <span>{t(link.label)}</span>
            </a>
          );
        })}
      </nav>

      <button
        id="lang"
        type="button"
        onClick={toggleLocale}
        aria-label={t(header.langToggleAria)}
      >
        <span>JP</span> / <span>ES</span>
      </button>

      <button
        id="menu"
        type="button"
        aria-controls="nav"
        aria-expanded={menuOpen}
        aria-label={t(menuOpen ? header.menuCloseAria : header.menuOpenAria)}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? "×" : "☰"}
      </button>
    </header>
  );
}
