"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage, usePreviewModal } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";

export function RetabloGalleryClient() {
  const { t } = useLanguage();
  const { openRetablo } = usePreviewModal();
  const [doorsOpen, setDoorsOpen] = useState(false);
  const { retablo } = pulsoContent;
  const closedPhoto = retablo.photos[0];
  const openPhoto = retablo.photos[1];

  const currentPhotoIndex = doorsOpen ? 1 : 0;

  return (
    <figure className="retablo-figure">
      <button
        type="button"
        className={`retablo-stage${doorsOpen ? " is-open" : ""}`}
        aria-label={`${t(doorsOpen ? openPhoto.alt : closedPhoto.alt)} — ${t(
          retablo.zoomLabel,
        )}`}
        onClick={() => openRetablo(currentPhotoIndex)}
      >
        <Image
          src={closedPhoto.asset.src}
          alt={t(closedPhoto.alt)}
          width={closedPhoto.asset.width}
          height={closedPhoto.asset.height}
          loading="eager"
          sizes="(max-width: 760px) 84vw, 520px"
          quality={90}
          className="retablo-layer retablo-closed"
        />
        <Image
          src={openPhoto.asset.src}
          alt={t(openPhoto.alt)}
          width={openPhoto.asset.width}
          height={openPhoto.asset.height}
          loading="eager"
          sizes="(max-width: 760px) 84vw, 520px"
          quality={90}
          className="retablo-layer retablo-open"
        />
      </button>

      <div className="retablo-actions">
        <button
          type="button"
          className="retablo-toggle-btn"
          aria-pressed={doorsOpen}
          onClick={() => setDoorsOpen((prev) => !prev)}
        >
          {t(doorsOpen ? retablo.closeDoorsLabel : retablo.openDoorsLabel)}
        </button>

        <button
          type="button"
          className="retablo-zoom-btn"
          aria-label={t(retablo.zoomLabel)}
          onClick={() => openRetablo(currentPhotoIndex)}
        >
          ＋
        </button>
      </div>

      <figcaption>{retablo.caption}</figcaption>
    </figure>
  );
}
