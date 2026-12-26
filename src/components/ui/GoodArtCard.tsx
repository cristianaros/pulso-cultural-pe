import React from "react";
import Image from "next/image";
import type { GoodItem, ImageAsset } from "@/types/pulso";

export const GOOD_IMAGE_SIZES = "(max-width: 760px) 84vw, 492px";

export function GoodArtCard({
  item,
  eager = false,
  overrideAsset,
  alt = "",
}: {
  readonly item: GoodItem;
  readonly eager?: boolean;
  readonly overrideAsset?: ImageAsset;
  readonly alt?: string;
}) {
  const assetsToRender = overrideAsset ? [overrideAsset] : item.assets;

  return (
    <span
      className={`art ${item.variant}`}
      style={{ "--bg": item.bgColor } as React.CSSProperties}
    >
      {assetsToRender.map((asset) => (
        <Image
          key={asset.src}
          src={asset.src}
          alt={alt}
          width={asset.width}
          height={asset.height}
          unoptimized={asset.unoptimized}
          loading={eager ? "eager" : "lazy"}
          sizes={GOOD_IMAGE_SIZES}
          quality={90}
        />
      ))}
    </span>
  );
}
