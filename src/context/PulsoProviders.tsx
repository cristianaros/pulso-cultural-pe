"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { pulsoContent } from "@/data/pulsoContent";
import {
  clampIndex,
  getGoodsForCategory,
  stepCategoryId,
  stepVariantIndex,
} from "@/lib/goodsNavigation";
import type {
  BilingualText,
  GoodCategoryId,
  GoodItem,
  GoodVariant,
  Locale,
  ModalState,
} from "@/types/pulso";

interface LanguageContextValue {
  readonly locale: Locale;
  readonly toggleLocale: () => void;
  readonly t: (text: BilingualText) => string;
}

interface ModalContextValue {
  readonly modal: ModalState;
  readonly openGood: (category: GoodCategoryId, indexInList: number) => void;
  readonly openTicket: (index: number) => void;
  readonly openRetablo: (index: number) => void;
  readonly stepModal: (delta: number) => void;
  readonly stepModalCategory: (delta: number) => void;
  readonly canStepCategory: (delta: number) => boolean;
  readonly toggleModalBack: () => void;
  readonly closeModal: () => void;
  readonly getActiveGoodList: () => readonly GoodItem[];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const ModalContext = createContext<ModalContextValue | null>(null);

const TICKETS_COUNT = pulsoContent.special.tickets.length;
const RETABLO_COUNT = pulsoContent.retablo.photos.length;

export function getGoodsByCategory(
  category: GoodCategoryId,
): readonly GoodItem[] {
  return getGoodsForCategory(pulsoContent.goods.items, category);
}

export function PulsoProviders({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ja");
  const [modal, setModal] = useState<ModalState>({
    open: false,
    mode: "good",
    category: "post",
    featuredOnly: false,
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
    (category: GoodCategoryId, indexInList: number) => {
      const targetCategory: GoodCategoryId =
        category === "all" ? "post" : category;
      const list = getGoodsByCategory(targetCategory);
      setModal({
        open: true,
        mode: "good",
        category: targetCategory,
        featuredOnly: false,
        index: clampIndex(indexInList, list.length),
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
      index: clampIndex(index, TICKETS_COUNT),
      showBack: false,
    });
  }, []);

  const openRetablo = useCallback((index: number) => {
    setModal({
      open: true,
      mode: "retablo",
      category: "all",
      featuredOnly: false,
      index: clampIndex(index, RETABLO_COUNT),
      showBack: false,
    });
  }, []);

  const stepModal = useCallback((delta: number) => {
    setModal((prev) => {
      const total =
        prev.mode === "ticket"
          ? TICKETS_COUNT
          : prev.mode === "retablo"
            ? RETABLO_COUNT
            : getGoodsByCategory(prev.category).length;
      const nextIndex = stepVariantIndex(prev.index, delta, total);
      if (nextIndex === prev.index) return prev;
      return {
        ...prev,
        index: nextIndex,
        showBack: false,
      };
    });
  }, []);

  const stepModalCategory = useCallback((delta: number) => {
    setModal((prev) => {
      if (prev.mode !== "good" || prev.category === "all") return prev;
      const nextCategory = stepCategoryId(
        pulsoContent.goods.categories,
        prev.category as GoodVariant,
        delta,
      );
      if (!nextCategory) return prev;
      return {
        ...prev,
        category: nextCategory,
        index: 0,
        showBack: false,
      };
    });
  }, []);

  const canStepCategory = useCallback(
    (delta: number) => {
      if (modal.mode !== "good" || modal.category === "all") return false;
      return (
        stepCategoryId(
          pulsoContent.goods.categories,
          modal.category as GoodVariant,
          delta,
        ) !== null
      );
    },
    [modal.category, modal.mode],
  );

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
    () => getGoodsByCategory(modal.category),
    [modal.category],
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
      openRetablo,
      stepModal,
      stepModalCategory,
      canStepCategory,
      toggleModalBack,
      closeModal,
      getActiveGoodList,
    }),
    [
      modal,
      openGood,
      openTicket,
      openRetablo,
      stepModal,
      stepModalCategory,
      canStepCategory,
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
