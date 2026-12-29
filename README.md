# PULSO | ペルー文化展 — Alessandra Kohatsu

Aplicación web cultural bilingüe (`JP / ES`) construida con **Next.js 16 (App Router) + TypeScript estricto**, optimizada para carga instantánea en celulares al escanear los códigos QR de la exhibición y lista para desplegar en **Vercel**.

## Arquitectura Next.js 16 + TypeScript

- **`src/types/pulso.ts`**: Interfaces y tipos estrictos de dominio (`Locale`, `BilingualText`, `ImageAsset`, `GoodItem`, `CommemorativeTicket`, `ModalState`, `PulsoSiteContent`).
- **`src/data/pulsoContent.ts`**: Diccionario tipado (`satisfies PulsoSiteContent`) con todos los textos y etiquetas ARIA en japonés y español, 54 artículos de colección (5 postales, bolsa de tela, 9 pins, 14 llaveros acrílicos, 24 stickers troquelados con vista de reverso y bolsas de papel), y 3 tickets conmemorativos.
- **`src/app/page.tsx` & `src/components/sections/*.tsx`**: **Server Components** puros para las 7 secciones (`HOME`, `ABOUT`, `CULTURE`, `RETABLO`, `GOODS`, `SPECIAL` y `EXHIBITION`), delegando únicamente las hojas interactivas a islas cliente ligeras (`Header`, `Bilingual`, `BackToTopLink`, `GoodsGalleryClient`, `SpecialTicketsClient`, `PreviewDialog`, `ScrollRevealObserver`).
- **`public/assets/` & `next/image`**: Vectores SVG optimizados con SVGO y gráficos raster convertidos a WebP (~1.2 MB en total para los 39 productos y 3 tickets; solo ~35 KB descargados inicialmente al escanear el QR en `01 HOME` con `preload` + `fetchPriority="high"`, `CLS = 0` y precarga diferida por `IntersectionObserver` al acercarse a `#goods`).

## Desarrollo y despliegue

```bash
npm install
npm run dev
```

Conecta `cristianaros/pulso-cultural-pe` en **Vercel** con los valores predeterminados de Next.js (`npm run build`).
