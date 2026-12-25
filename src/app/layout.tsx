import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  Zen_Kaku_Gothic_New,
  Shippori_Mincho,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-es",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-sans-ja",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const shipporiMincho = Shippori_Mincho({
  variable: "--font-poetic-ja",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://pulso-cultural-pe.vercel.app"
  ),
  title: "PULSO — ペルー文化展 | Exhibición Cultural del Perú",
  description:
    "ペルーの彩り、心に響く。2027.3.5(金)–3.7(日) 東京デザイン専門学校 ギャラリー AMI。Exhibición cultural y galería de diseño gráfico sobre las tradiciones, el retablo ayacuchano y la riqueza visual del Perú.",
  openGraph: {
    title: "PULSO — ペルー文化展 | Exhibición Cultural del Perú",
    description:
      "2027.3.5(金)–3.7(日) 10:00–16:00 ｜ 東京デザイン専門学校 ギャラリー AMI ｜ 入場無料 / Entrada gratuita",
    type: "website",
    images: ["/images/hero/hero-main.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF2E4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
      className={`${bricolage.variable} ${plusJakarta.variable} ${zenKaku.variable} ${shipporiMincho.variable}`}
    >
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
