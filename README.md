# PULSO | ペルー文化展 — Alessandra Kohatsu

Aplicación web cultural bilingüe (`JP / ES`) construida con **Next.js 16 (App Router) + TypeScript estricto**, optimizada para carga instantánea en celulares al escanear los códigos QR de la exhibición y lista para desplegar en **Vercel**.

## Arquitectura Next.js + TypeScript

- **`src/types/pulso.ts`**: Interfaces y tipos estrictos de dominio (`Locale`, `BilingualText`, `ImageAsset`, `GoodItem`, `CommemorativeTicket`, `ModalState`, `PulsoSiteContent`).
- **`src/data/pulsoContent.ts`**: Diccionario tipado (`satisfies PulsoSiteContent`) con todos los textos en japonés y español, rutas y dimensiones intrínsecas de activos.
- **`src/app/page.tsx` & `src/components/sections/*.tsx`**: **Server Components** puros para la estructura de las 7 secciones (`HOME`, `ABOUT`, `CULTURE`, `RETABLO`, `GOODS`, `SPECIAL` y `EXHIBITION`), delegando únicamente las hojas interactivas a islas cliente ligeras (`Header`, `Bilingual`, `GoodsGalleryClient`, `SpecialTicketsClient`, `PreviewDialog`, `ScrollRevealObserver`).
- **`public/assets/` & `next/image`**: Vectores SVG optimizados con SVGO y gráficos raster convertidos a WebP de alta nitidez (~680 KB en total, ~35 KB en portada inicial con `priority` para LCP inmediato y `CLS = 0`).

## Desarrollo y despliegue

```bash
npm install
npm run dev
```

Conecta `cristianaros/pulso-cultural-pe` en **Vercel** con los valores predeterminados de Next.js (`npm run build`).
