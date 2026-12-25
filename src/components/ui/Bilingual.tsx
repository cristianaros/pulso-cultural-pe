"use client";

import { useLanguage } from "@/context/PulsoProviders";
import type { BilingualText } from "@/types/pulso";

/**
 * Isla cliente ultraligera que proyecta el texto activo (JA o ES)
 * permitiendo que las secciones contenedoras sean Server Components puros.
 */
export function Bilingual({ text }: { readonly text: BilingualText }) {
  const { t } = useLanguage();
  return <>{t(text)}</>;
}
