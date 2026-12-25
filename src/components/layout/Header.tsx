"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";

export function Header() {
  const { hasToggled, toggleLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const { header } = pulsoContent;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header>
      <a href="#top" aria-label="PULSO">
        <Image
          src={header.logo.src}
          width={header.logo.width}
          height={header.logo.height}
          unoptimized={header.logo.unoptimized}
          priority
          alt="PULSO"
        />
      </a>

      <nav
        id="nav"
        className={menuOpen ? "open" : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {header.nav.map((link) => (
          <a key={link.href} href={link.href}>
            <span>{t(link.label)}</span>
          </a>
        ))}
      </nav>

      <button
        id="lang"
        type="button"
        onClick={toggleLocale}
        aria-label={hasToggled ? t(header.langToggleAria) : header.langInitialAria}
      >
        <span>JP</span> / <span>ES</span>
      </button>

      <button
        id="menu"
        type="button"
        aria-controls="nav"
        aria-expanded={menuOpen}
        aria-label={header.menuAria}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? "×" : "☰"}
      </button>
    </header>
  );
}
