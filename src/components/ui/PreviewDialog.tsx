"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage, usePreviewModal } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import { GOOD_IMAGE_SIZES, GoodArtCard } from "@/components/ui/GoodArtCard";

export function PreviewDialog() {
  const { t } = useLanguage();
  const { modal, stepModal, toggleModalBack, closeModal, getActiveGoodList } =
    usePreviewModal();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modal.open && !dialog.open) {
      dialog.showModal();
    } else if (!modal.open && dialog.open) {
      dialog.close();
    }
  }, [modal.open]);

  const activeGoodsList = getActiveGoodList();
  const activeTicket =
    pulsoContent.special.tickets[modal.index] ??
    pulsoContent.special.tickets[0];
  const activeGood = activeGoodsList[modal.index] ?? activeGoodsList[0];
  const totalCount =
    modal.mode === "ticket"
      ? pulsoContent.special.tickets.length
      : activeGoodsList.length;
  const canStep = totalCount > 1;
  // Precarga las imágenes vecinas para que avanzar/retroceder sea instantáneo.
  const neighborAssets =
    modal.open && modal.mode === "good" && canStep
      ? [-1, 1]
          .map(
            (d) =>
              activeGoodsList[
                (modal.index + d + activeGoodsList.length) %
                  activeGoodsList.length
              ]?.assets[0],
          )
          .filter((a): a is NonNullable<typeof a> => Boolean(a))
      : [];

  useEffect(() => {
    if (!modal.open || !canStep) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        stepModal(e.key === "ArrowLeft" ? -1 : 1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modal.open, canStep, stepModal]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onClose={closeModal}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || !canStep) return;
        const touch = e.changedTouches[0];
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          stepModal(dx < 0 ? 1 : -1);
        }
      }}
      onClick={(e) => {
        const dialog = dialogRef.current;
        if (dialog && e.target === dialog) {
          const r = dialog.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          ) {
            closeModal();
          }
        }
      }}
    >
      <button
        id="close"
        type="button"
        aria-label={t(pulsoContent.dialog.closeAria)}
        onClick={closeModal}
      >
        ×
      </button>

      {neighborAssets.length > 0 && (
        <div aria-hidden="true" hidden>
          {neighborAssets.map((asset) => (
            <Image
              key={asset.src}
              src={asset.src}
              alt=""
              width={asset.width}
              height={asset.height}
              unoptimized={asset.unoptimized}
              loading="eager"
              sizes={GOOD_IMAGE_SIZES}
              quality={90}
            />
          ))}
        </div>
      )}

      <div id="detail">
        {modal.open &&
          (modal.mode === "ticket" ? (
            <>
              <Image
                className="big"
                src={activeTicket.asset.src}
                alt={t(activeTicket.name)}
                width={activeTicket.asset.width}
                height={activeTicket.asset.height}
                loading="eager"
                sizes="272px"
                quality={90}
              />
              <h3 id="modal-title">
                {activeTicket.numberLabel} · {t(activeTicket.name)}
              </h3>
            </>
          ) : (
            activeGood && (
              <>
                <GoodArtCard
                  item={activeGood}
                  eager
                  alt={
                    modal.showBack && activeGood.backAsset
                      ? `${t(activeGood.name)} (${t(
                          pulsoContent.goods.backAltSuffix,
                        )})`
                      : t(activeGood.name)
                  }
                  overrideAsset={
                    modal.showBack && activeGood.backAsset
                      ? activeGood.backAsset
                      : undefined
                  }
                />
                <div className="modal-head-row">
                  <h3 id="modal-title">{t(activeGood.name)}</h3>
                  {activeGood.backAsset && (
                    <button
                      type="button"
                      className="flip-btn"
                      onClick={toggleModalBack}
                    >
                      {t(
                        modal.showBack
                          ? pulsoContent.goods.viewFrontLabel
                          : pulsoContent.goods.viewBackLabel,
                      )}
                    </button>
                  )}
                </div>
                <p>{t(activeGood.description)}</p>
                <small>{t(pulsoContent.goods.modalReferenceNote)}</small>
              </>
            )
          ))}
      </div>

      <div className="arrows">
        <button
          id="prev"
          type="button"
          disabled={!canStep}
          aria-label={t(pulsoContent.dialog.prevAria)}
          onClick={() => stepModal(-1)}
        >
          ←
        </button>
        <span id="num">
          {modal.index + 1} / {totalCount}
        </span>
        <button
          id="next"
          type="button"
          disabled={!canStep}
          aria-label={t(pulsoContent.dialog.nextAria)}
          onClick={() => stepModal(1)}
        >
          →
        </button>
      </div>
    </dialog>
  );
}
