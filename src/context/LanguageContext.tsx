"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";

export type Lang = "ja" | "es";

export interface LocalizedText {
  ja: string;
  es: string;
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: (text: LocalizedText) => string;
}

const STORAGE_KEY = "pulso-lang";

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function detectPreferredLanguage(): Lang {
  if (typeof window === "undefined") return "ja";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ja" || saved === "es") {
      return saved;
    }
  } catch {
    // Ignorar errores de almacenamiento privado
  }

  const candidates =
    typeof navigator !== "undefined"
      ? [...(navigator.languages || []), navigator.language || ""]
      : [];

  for (const code of candidates) {
    const normalized = code.toLowerCase();
    if (normalized.startsWith("es")) return "es";
    if (normalized.startsWith("ja")) return "ja";
  }

  // Respaldo en japonés para visitantes que escanean el QR en la exhibición en Tokio
  return "ja";
}

let cachedClientLang: Lang | null = null;
const listeners = new Set<() => void>();

function subscribeLanguage(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getClientLanguageSnapshot(): Lang {
  if (cachedClientLang === null) {
    cachedClientLang = detectPreferredLanguage();
  }
  return cachedClientLang;
}

function getServerLanguageSnapshot(): Lang {
  return "ja";
}

function updateStoredLanguage(next: Lang) {
  cachedClientLang = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignorar errores de almacenamiento privado
  }
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLanguage,
    getClientLanguageSnapshot,
    getServerLanguageSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    updateStoredLanguage(next);
  }, []);

  const toggleLang = useCallback(() => {
    updateStoredLanguage(lang === "ja" ? "es" : "ja");
  }, [lang]);

  const t = useCallback(
    (text: LocalizedText) => {
      return text[lang] ?? text.ja;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
