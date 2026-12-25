import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://pulso-cultural-pe.vercel.app"
  ),
  title: "PULSO | ペルー文化展",
  description:
    "ペルーの彩り、心に響く。2027.3.5(金) — 3.7(日) 10:00 – 16:00 東京デザイン専門学校 ギャラリーAMI ｜ Alessandra Kohatsu",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body id="top">{children}</body>
    </html>
  );
}
