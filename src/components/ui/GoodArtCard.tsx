import React from "react";
import Image from "next/image";
import type { GoodItem, ImageAsset } from "@/types/pulso";

export function GoodArtCard({
  item,
  priority = false,
  overrideAsset,
}: {
  readonly item: GoodItem;
  readonly priority?: boolean;
  readonly overrideAsset?: ImageAsset;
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
          alt=""
          width={asset.width}
          height={asset.height}
          unoptimized={asset.unoptimized}
          priority={priority}
          loading={priority ? undefined : "eager"}
          sizes="(max-width: 760px) 44vw, 400px"
          quality={90}
        />
      ))}
    </span>
  );
}
