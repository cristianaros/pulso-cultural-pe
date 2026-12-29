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
  GoodCategoryId,
  GoodItem,
  Locale,
  ModalState,
} from "@/types/pulso";
import { pulsoContent } from "@/data/pulsoContent";

interface LanguageContextValue {
  readonly locale: Locale;
  readonly toggleLocale: () => void;
  readonly t: (text: BilingualText) => string;
}

interface ModalContextValue {
  readonly modal: ModalState;
  readonly openGood: (
    category: GoodCategoryId,
    indexInList: number,
    featuredOnly?: boolean,
  ) => void;
  readonly openTicket: (index: number) => void;
  readonly stepModal: (delta: number) => void;
  readonly toggleModalBack: () => void;
  readonly closeModal: () => void;
  readonly getActiveGoodList: () => readonly GoodItem[];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const ModalContext = createContext<ModalContextValue | null>(null);

const TICKETS_COUNT = pulsoContent.special.tickets.length;

function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function getGoodsByCategory(
  category: GoodCategoryId,
  featuredOnly = false,
): readonly GoodItem[] {
  if (category === "all") {
    return featuredOnly
      ? pulsoContent.goods.items.filter((item) => item.featuredInAll)
      : pulsoContent.goods.items;
  }
  return pulsoContent.goods.items.filter((item) => item.category === category);
}

export function PulsoProviders({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ja");
  const [modal, setModal] = useState<ModalState>({
    open: false,
    mode: "good",
    category: "all",
    featuredOnly: true,
    index: 0,
    showBack: false,
  });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === "ja" ? "es" : "ja"));
  }, []);

  const t = useCallback((text: BilingualText) => text[locale], [locale]);

  const openGood = useCallback(
    (category: GoodCategoryId, indexInList: number, featuredOnly = false) => {
      // Desde "Todo" el visor recorre todo el catálogo (agrupado por categoría,
      // así que de un pin se pasa al siguiente pin); desde una pestaña de
      // categoría solo recorre esa categoría.
      const clicked = getGoodsByCategory(category, featuredOnly)[indexInList];
      const list = getGoodsByCategory(category, false);
      const idx = clicked ? list.findIndex((g) => g.id === clicked.id) : -1;
      setModal({
        open: true,
        mode: "good",
        category,
        featuredOnly: false,
        index: idx >= 0 ? idx : wrapIndex(indexInList, list.length),
        showBack: false,
      });
    },
    [],
  );

  const openTicket = useCallback((index: number) => {
    setModal({
      open: true,
      mode: "ticket",
      category: "all",
      featuredOnly: false,
      index: wrapIndex(index, TICKETS_COUNT),
      showBack: false,
    });
  }, []);

  const stepModal = useCallback((delta: number) => {
    setModal((prev) => {
      const total =
        prev.mode === "ticket"
          ? TICKETS_COUNT
          : getGoodsByCategory(prev.category, prev.featuredOnly).length;
      if (total <= 1) return prev;
      return {
        ...prev,
        index: wrapIndex(prev.index + delta, total),
        showBack: false,
      };
    });
  }, []);

  const toggleModalBack = useCallback(() => {
    setModal((prev) => ({
      ...prev,
      showBack: !prev.showBack,
    }));
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) =>
      prev.open ? { ...prev, open: false, showBack: false } : prev,
    );
  }, []);

  const getActiveGoodList = useCallback(
    () => getGoodsByCategory(modal.category, modal.featuredOnly),
    [modal.category, modal.featuredOnly],
  );

  const langValue = useMemo<LanguageContextValue>(
    () => ({ locale, toggleLocale, t }),
    [locale, toggleLocale, t],
  );

  const modalValue = useMemo<ModalContextValue>(
    () => ({
      modal,
      openGood,
      openTicket,
      stepModal,
      toggleModalBack,
      closeModal,
      getActiveGoodList,
    }),
    [
      modal,
      openGood,
      openTicket,
      stepModal,
      toggleModalBack,
      closeModal,
      getActiveGoodList,
    ],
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
