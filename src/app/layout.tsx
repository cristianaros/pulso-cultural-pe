import { FloatingTopButton } from "@/components/ui/FloatingTopButton";
import type { Metadata, Viewport } from "next";
import { pulsoContent } from "@/data/pulsoContent";
import { PulsoProviders } from "@/context/PulsoProviders";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://pulso-cultural-pe.vercel.app",
  ),
  title: pulsoContent.meta.title,
  description: pulsoContent.meta.description,
  authors: [{ name: pulsoContent.about.author }],
  openGraph: {
    title: pulsoContent.meta.title,
    description: pulsoContent.meta.description,
    type: "website",
    locale: "ja_JP",
    alternateLocale: ["es_PE", "es_ES"],
    images: [
      {
        url: "/assets/postcard0.webp",
        width: 567,
        height: 840,
        alt: pulsoContent.meta.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pulsoContent.meta.title,
    description: pulsoContent.meta.description,
    images: ["/assets/postcard0.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff5e5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body id="top">
        <PulsoProviders>
          {children}
          <FloatingTopButton />
        </PulsoProviders>
      </body>
    </html>
  );
}
