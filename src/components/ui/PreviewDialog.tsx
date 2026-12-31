"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage, usePreviewModal } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import { formatTwoDigitCounter } from "@/lib/goodsNavigation";
import type { ImageAsset } from "@/types/pulso";
import { GOOD_IMAGE_SIZES, GoodArtCard } from "@/components/ui/GoodArtCard";

export function PreviewDialog() {
  const { t } = useLanguage();
  const {
    modal,
    stepModal,
    stepModalCategory,
    canStepCategory,
    toggleModalBack,
    closeModal,
    getActiveGoodList,
  } = usePreviewModal();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modal.open && !dialog.open) {
      lastTriggerRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      dialog.showModal();
    } else if (!modal.open && dialog.open) {
      dialog.close();
      lastTriggerRef.current?.focus();
    }
  }, [modal.open]);

  const activeGoodsList = getActiveGoodList();
  const activeTicket =
    pulsoContent.special.tickets[modal.index] ??
    pulsoContent.special.tickets[0];
  const activeRetabloPhoto =
    pulsoContent.retablo.photos[modal.index] ?? pulsoContent.retablo.photos[0];
  const activeGood = activeGoodsList[modal.index] ?? activeGoodsList[0];
  const totalCount =
    modal.mode === "ticket"
      ? pulsoContent.special.tickets.length
      : modal.mode === "retablo"
        ? pulsoContent.retablo.photos.length
        : activeGoodsList.length;
  const canStepPrev = modal.index > 0;
  const canStepNext = modal.index < totalCount - 1;
  const hasPrevCat = canStepCategory(-1);
  const hasNextCat = canStepCategory(1);

  const neighborAssets: ImageAsset[] =
    modal.open && totalCount > 1
      ? [-1, 1]
          .map((d): ImageAsset | undefined => {
            const idx = modal.index + d;
            if (idx < 0 || idx >= totalCount) return undefined;
            if (modal.mode === "good") return activeGoodsList[idx]?.assets[0];
            if (modal.mode === "retablo")
              return pulsoContent.retablo.photos[idx]?.asset;
            return undefined;
          })
          .filter((a): a is ImageAsset => Boolean(a))
      : [];

  useEffect(() => {
    if (!modal.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        stepModal(-1);
      } else if (e.key === "ArrowRight") {
        stepModal(1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modal.open, stepModal]);

  const handleClose = () => {
    closeModal();
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const { dialog, retablo } = pulsoContent;
  const isRetabloModal = modal.mode === "retablo";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current || e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        className="modal-shell"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            handleClose();
          }
        }}
      >
        {modal.open && modal.mode === "good" && (
          <button
            type="button"
            className="cat-nav cat-nav-desktop prev"
            disabled={!hasPrevCat}
            aria-label={t(dialog.prevCategoryAria)}
            onClick={() => stepModalCategory(-1)}
          >
            ‹ {t(dialog.prevCategoryLabel)}
          </button>
        )}

        <div className={`modal-card${isRetabloModal ? " is-retablo" : ""}`}>
          <div className="modal-top">
            <h3 id="modal-title">
              {modal.open &&
                (modal.mode === "ticket"
                  ? `${activeTicket.numberLabel} · ${t(activeTicket.name)}`
                  : modal.mode === "retablo"
                    ? t(retablo.kickerLabel)
                    : activeGood
                      ? t(activeGood.name)
                      : "")}
            </h3>
            <button
              id="close"
              type="button"
              aria-label={t(dialog.closeAria)}
              onClick={handleClose}
            >
              ×
            </button>
          </div>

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

          <div
            id="detail"
            onTouchStart={(e) => {
              const touch = e.touches[0];
              touchStart.current = { x: touch.clientX, y: touch.clientY };
            }}
            onTouchEnd={(e) => {
              const start = touchStart.current;
              touchStart.current = null;
              if (!start) return;
              const touch = e.changedTouches[0];
              const dx = touch.clientX - start.x;
              const dy = touch.clientY - start.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                stepModal(dx < 0 ? 1 : -1);
              }
            }}
          >
            {modal.open &&
              (modal.mode === "ticket" ? (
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
              ) : modal.mode === "retablo" ? (
                <div className="retablo-modal-stage">
                  <Image
                    className="retablo-modal-img"
                    src={activeRetabloPhoto.asset.src}
                    alt={t(activeRetabloPhoto.alt)}
                    width={activeRetabloPhoto.asset.width}
                    height={activeRetabloPhoto.asset.height}
                    loading="eager"
                    sizes="(max-width: 760px) 88vw, 480px"
                    quality={90}
                  />
                </div>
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
                    {activeGood.backAsset && (
                      <div className="modal-head-row">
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
                      </div>
                    )}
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
              disabled={!canStepPrev}
              aria-label={t(
                isRetabloModal ? retablo.prevPhotoAria : dialog.prevImageAria,
              )}
              onClick={() => stepModal(-1)}
            >
              ←
            </button>
            <span id="num">
              {formatTwoDigitCounter(modal.index, totalCount)}
            </span>
            <button
              id="next"
              type="button"
              disabled={!canStepNext}
              aria-label={t(
                isRetabloModal ? retablo.nextPhotoAria : dialog.nextImageAria,
              )}
              onClick={() => stepModal(1)}
            >
              →
            </button>
          </div>

          {modal.open && modal.mode === "good" && (
            <div className="cat-nav-mobile">
              <button
                type="button"
                className="cat-nav"
                disabled={!hasPrevCat}
                aria-label={t(dialog.prevCategoryAria)}
                onClick={() => stepModalCategory(-1)}
              >
                ‹ {t(dialog.prevCategoryLabel)}
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                className="cat-nav"
                disabled={!hasNextCat}
                aria-label={t(dialog.nextCategoryAria)}
                onClick={() => stepModalCategory(1)}
              >
                {t(dialog.nextCategoryLabel)} ›
              </button>
            </div>
          )}
        </div>

        {modal.open && modal.mode === "good" && (
          <button
            type="button"
            className="cat-nav cat-nav-desktop next"
            disabled={!hasNextCat}
            aria-label={t(dialog.nextCategoryAria)}
            onClick={() => stepModalCategory(1)}
          >
            {t(dialog.nextCategoryLabel)} ›
          </button>
        )}
      </div>
    </dialog>
  );
}
