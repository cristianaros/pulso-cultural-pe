# PULSO — ペルー文化展 (Exhibición Cultural del Perú)

Página web cultural y galería de diseño gráfico (mobile-first, pensada para acceso mediante códigos QR desde los pósteres físicos de la exhibición) construida con **Next.js (App Router) + TypeScript** y lista para desplegar en **Vercel**.

## Secciones incluidas

1. **HOME**: Logotipo `PULSO`, ilustración principal ampliable y tarjeta rápida de exhibición.
2. **ABOUT**: Explicación del proyecto (`PULSO とは？`) y concepto (`伝統を、もっと身近に。`).
3. **CULTURE**: Elementos culturales peruanos ilustrados con ampliación y descripción bilingüe.
4. **RETABLO**: Historia del Retablo Ayacuchano y galería interactiva de la pieza física y su proceso.
5. **GOODS**: Galería de productos originales con filtros por categorías y visor ampliable (sin carrito ni pagos).
6. **SPECIAL**: Presentación de los 3 tickets conmemorativos con silueta troquelada.
7. **EXHIBITION**: Fechas (`2027.3.5 – 3.7`), horario (`10:00 – 16:00`), ubicación (`東京デザイン専門学校 ギャラリー AMI`), mapa y acceso directo en Google Maps.

## Cómo reemplazar imágenes y textos (Japonés / Español)

1. **Imágenes y logotipo:** Coloca tus archivos definitivos (`.jpg`, `.png`, `.webp` o `.svg`) dentro de las subcarpetas de `public/images/`:
   - `public/images/brand/logo-pulso.svg` — Logotipo oficial
   - `public/images/hero/hero-main.jpg` — Ilustración principal
   - `public/images/culture/` — Ilustraciones culturales
   - `public/images/retablo/` — Fotografías de la pieza física del Retablo
   - `public/images/goods/` — Fotografías de los productos diseñados
   - `public/images/tickets/` — Imágenes de los 3 tickets conmemorativos
2. **Textos bilingües (`ja` / `es`) y categorías:** Edita un único archivo:
   - `src/data/pulsoContent.ts`
3. **Paleta de colores:** Todas las variables CSS están centralizadas al inicio de:
   - `src/app/globals.css`

## Desarrollo local y despliegue en Vercel

```bash
npm install
npm run dev
```

Para publicar en **Vercel**, basta con conectar este repositorio de GitHub (`cristianaros/pulso-cultural-pe`) en Vercel con la configuración predeterminada de Next.js (`npm run build`).
