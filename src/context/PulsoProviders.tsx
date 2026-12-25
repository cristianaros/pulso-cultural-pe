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
  readonly hasToggled: boolean;
  readonly toggleLocale: () => void;
  readonly t: (text: BilingualText) => string;
}

interface ModalContextValue {
  readonly modal: ModalState;
  readonly openGood: (category: GoodCategoryId, indexInCategory: number) => void;
  readonly openTicket: (index: number) => void;
  readonly stepModal: (delta: number) => void;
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
  category: GoodCategoryId
): readonly GoodItem[] {
  if (category === "all") return pulsoContent.goods.items;
  return pulsoContent.goods.items.filter((item) => item.category === category);
}

export function PulsoProviders({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ja");
  const [hasToggled, setHasToggled] = useState(false);
  const [modal, setModal] = useState<ModalState>({
    open: false,
    mode: "good",
    category: "all",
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

  const openGood = useCallback(
    (category: GoodCategoryId, indexInCategory: number) => {
      const list = getGoodsByCategory(category);
      setModal({
        open: true,
        mode: "good",
        category,
        index: wrapIndex(indexInCategory, list.length),
      });
    },
    []
  );

  const openTicket = useCallback((index: number) => {
    setModal({
      open: true,
      mode: "ticket",
      category: "all",
      index: wrapIndex(index, TICKETS_COUNT),
    });
  }, []);

  const stepModal = useCallback((delta: number) => {
    setModal((prev) => {
      const total =
        prev.mode === "ticket"
          ? TICKETS_COUNT
          : getGoodsByCategory(prev.category).length;
      return {
        ...prev,
        index: wrapIndex(prev.index + delta, total),
      };
    });
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) => (prev.open ? { ...prev, open: false } : prev));
  }, []);

  const getActiveGoodList = useCallback(
    () => getGoodsByCategory(modal.category),
    [modal.category]
  );

  const langValue = useMemo<LanguageContextValue>(
    () => ({ locale, hasToggled, toggleLocale, t }),
    [locale, hasToggled, toggleLocale, t]
  );

  const modalValue = useMemo<ModalContextValue>(
    () => ({
      modal,
      openGood,
      openTicket,
      stepModal,
      closeModal,
      getActiveGoodList,
    }),
    [modal, openGood, openTicket, stepModal, closeModal, getActiveGoodList]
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
