"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";

/** Botón flotante que aparece al bajar y devuelve al inicio de la página. */
export function FloatingTopButton() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#top"
      id="to-top"
      className={visible ? "show" : undefined}
      aria-label={t(pulsoContent.footer.topAria)}
      tabIndex={visible ? 0 : -1}
    >
      ↑
    </a>
  );
}
