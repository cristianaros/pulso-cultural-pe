# PULSO | ペルー文化展 — Alessandra Kohatsu

Proyecto Next.js (App Router + TypeScript) que replica fielmente el diseño, las ilustraciones originales, la estructura y las interacciones bilingües (`JP / ES`) de `PULSO-Demo-Web.html`, listo para desplegar en **Vercel**.

## Estructura de archivos

- `public/assets/` — Activos vectoriales SVG e ilustraciones PNG originales (`logo-header.svg`, `logo-hero.svg`, `hero-woman.svg`, `hero-land.svg`, `bird.svg`, `flower.svg`, `flowers.svg`, `trim.svg`, `retablo.svg`, ilustraciones de `CULTURE`, `postcard0.png`, `bolsas.png` y `ticket0..2.png`).
- `src/app/globals.css` — Hoja de estilos exacta del diseño original.
- `src/data/pulsoContent.ts` — Textos bilingües (`JP / ES`), escenas culturales, desplegables, colección de productos y tickets conmemorativos.
- `src/app/page.tsx` — Página completa con las 7 secciones (`HOME`, `ABOUT`, `CULTURE`, `RETABLO`, `GOODS`, `SPECIAL` y `EXHIBITION`), filtros, cambio de idioma y visor modal `<dialog>`.

## Desarrollo y despliegue

```bash
npm install
npm run dev
```

Conecta el repositorio `cristianaros/pulso-cultural-pe` en **Vercel** con la configuración predeterminada de Next.js.
