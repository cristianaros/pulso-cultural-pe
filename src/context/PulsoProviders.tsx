"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  BilingualText,
  Locale,
  ModalMode,
  ModalState,
} from "@/types/pulso";
import { pulsoContent } from "@/data/pulsoContent";

interface LanguageContextValue {
  readonly locale: Locale;
  readonly hasToggled: boolean;
  readonly toggleLocale: () => void;
  readonly t: (text: BilingualText) => string;
}

interface ModalContextValue {
  readonly modal: ModalState;
  readonly openGood: (index: number) => void;
  readonly openTicket: (index: number) => void;
  readonly stepModal: (delta: number) => void;
  readonly closeModal: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const ModalContext = createContext<ModalContextValue | null>(null);

const GOODS_COUNT = pulsoContent.goods.items.length;
const TICKETS_COUNT = pulsoContent.special.tickets.length;

function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

export function PulsoProviders({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ja");
  const [hasToggled, setHasToggled] = useState(false);
  const [modal, setModal] = useState<ModalState>({
    open: false,
    mode: "good",
    index: 0,
  });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === "ja" ? "es" : "ja"));
    setHasToggled(true);
  }, []);

  const t = useCallback((text: BilingualText) => text[locale], [locale]);

  const openModalByMode = useCallback((mode: ModalMode, index: number) => {
    const total = mode === "ticket" ? TICKETS_COUNT : GOODS_COUNT;
    setModal({
      open: true,
      mode,
      index: wrapIndex(index, total),
    });
  }, []);

  const openGood = useCallback(
    (index: number) => openModalByMode("good", index),
    [openModalByMode]
  );

  const openTicket = useCallback(
    (index: number) => openModalByMode("ticket", index),
    [openModalByMode]
  );

  const stepModal = useCallback((delta: number) => {
    setModal((prev) => {
      const total = prev.mode === "ticket" ? TICKETS_COUNT : GOODS_COUNT;
      return {
        ...prev,
        index: wrapIndex(prev.index + delta, total),
      };
    });
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) => (prev.open ? { ...prev, open: false } : prev));
  }, []);

  const langValue = useMemo<LanguageContextValue>(
    () => ({ locale, hasToggled, toggleLocale, t }),
    [locale, hasToggled, toggleLocale, t]
  );

  const modalValue = useMemo<ModalContextValue>(
    () => ({ modal, openGood, openTicket, stepModal, closeModal }),
    [modal, openGood, openTicket, stepModal, closeModal]
  );

  return (
    <LanguageContext.Provider value={langValue}>
      <ModalContext.Provider value={modalValue}>
        {children}
      </ModalContext.Provider>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within PulsoProviders");
  }
  return ctx;
}

export function usePreviewModal(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("usePreviewModal must be used within PulsoProviders");
  }
  return ctx;
}
