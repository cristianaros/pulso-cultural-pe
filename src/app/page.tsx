import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CultureSection } from "@/components/sections/CultureSection";
import { RetabloSection } from "@/components/sections/RetabloSection";
import { GoodsSection } from "@/components/sections/GoodsSection";
import { SpecialSection } from "@/components/sections/SpecialSection";
import { VisitSection } from "@/components/sections/VisitSection";
import { PreviewDialog } from "@/components/ui/PreviewDialog";
import { ScrollRevealObserver } from "@/components/ui/ScrollRevealObserver";

export default function PulsoPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <CultureSection />
        <RetabloSection />
        <GoodsSection />
        <SpecialSection />
        <VisitSection />
      </main>
      <Footer />
      <PreviewDialog />
      <ScrollRevealObserver />
    </>
  );
}
