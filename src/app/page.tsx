"use client";

import React, { useState, useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HomeSection } from "@/components/sections/HomeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CultureSection } from "@/components/sections/CultureSection";
import { RetabloSection } from "@/components/sections/RetabloSection";
import { GoodsSection } from "@/components/sections/GoodsSection";
import { SpecialSection } from "@/components/sections/SpecialSection";
import { ExhibitionSection } from "@/components/sections/ExhibitionSection";
import { AndeanDivider } from "@/components/ui/FolkOrnaments";
import { LightboxModal, type LightboxSlide } from "@/components/ui/LightboxModal";

export default function PulsoPage() {
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenLightbox = useCallback((slides: LightboxSlide[], index: number) => {
    setLightboxSlides(slides);
    setLightboxIndex(index);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <>
      <Header />

      <main>
        {/* 01. HOME (Crema #FAF2E4) */}
        <HomeSection onOpenLightbox={handleOpenLightbox} />
        <AndeanDivider variant="zigzag" />

        {/* 02. ABOUT (Índigo #1A2244) */}
        <AboutSection />
        <AndeanDivider variant="stepped" />

        {/* 03. CULTURE (Crema #FAF2E4) */}
        <CultureSection onOpenLightbox={handleOpenLightbox} />
        <AndeanDivider variant="zigzag" />

        {/* 04. RETABLO (Índigo #1A2244) */}
        <RetabloSection onOpenLightbox={handleOpenLightbox} />
        <AndeanDivider variant="stepped" />

        {/* 05. GOODS (Crema #FAF2E4) */}
        <GoodsSection onOpenLightbox={handleOpenLightbox} />
        <AndeanDivider variant="zigzag" />

        {/* 06. SPECIAL (Índigo #1A2244) */}
        <SpecialSection onOpenLightbox={handleOpenLightbox} />
        <AndeanDivider variant="stepped" />

        {/* 07. EXHIBITION (Crema #FAF2E4) */}
        <ExhibitionSection />
      </main>

      <Footer />

      <LightboxModal
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
