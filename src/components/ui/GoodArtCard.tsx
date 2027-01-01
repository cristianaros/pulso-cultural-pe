import React from "react";
import Image from "next/image";
import type { GoodItem, ImageAsset } from "@/types/pulso";

export const GOOD_IMAGE_SIZES = "(max-width: 760px) 84vw, 492px";
/** Tamaño real de las tarjetas de la galería (2 columnas en móvil, 3 en escritorio). */
export const GALLERY_IMAGE_SIZES = "(max-width: 760px) 44vw, 33vw";

export function GoodArtCard({
  item,
  eager = false,
  overrideAsset,
  alt = "",
  sizes = GOOD_IMAGE_SIZES,
}: {
  readonly item: GoodItem;
  readonly eager?: boolean;
  readonly overrideAsset?: ImageAsset;
  readonly alt?: string;
  readonly sizes?: string;
}) {
  const assetsToRender = overrideAsset ? [overrideAsset] : item.assets;

  return (
    <span
      className={`art ${item.variant} ${item.id}`}
      style={{ "--bg": item.bgColor } as React.CSSProperties}
    >
      <span className="artwork" key={assetsToRender[0].src}>
        {assetsToRender.map((asset) => (
          <Image
            key={asset.src}
            src={asset.src}
            alt={alt}
            width={asset.width}
            height={asset.height}
            unoptimized={asset.unoptimized}
            loading={eager ? "eager" : "lazy"}
            sizes={sizes}
            quality={90}
          />
        ))}
      </span>
    </span>
  );
}
