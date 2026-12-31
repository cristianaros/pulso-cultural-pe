import type { Metadata } from "next";
import { PulsoProviders } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import "./globals.css";

export const metadata: Metadata = {
  title: pulsoContent.meta.title,
  description: pulsoContent.meta.description,
  openGraph: {
    title: pulsoContent.meta.title,
    description: pulsoContent.meta.description,
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body id="top">
        <PulsoProviders>{children}</PulsoProviders>
      </body>
    </html>
  );
}
