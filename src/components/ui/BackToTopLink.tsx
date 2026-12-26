"use client";

import { useLanguage } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";

export function BackToTopLink() {
  const { t } = useLanguage();
  return (
    <a href="#top" aria-label={t(pulsoContent.footer.topAria)}>
      ↑
    </a>
  );
}
