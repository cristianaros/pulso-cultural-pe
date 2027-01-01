"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage, usePreviewModal } from "@/context/PulsoProviders";
import { ProductPrice } from "@/components/ui/ProductPrice";
import { pulsoContent, ticketViews } from "@/data/pulsoContent";
import { formatTwoDigitCounter } from "@/lib/goodsNavigation";
import type { ImageAsset } from "@/types/pulso";
import { GOOD_IMAGE_SIZES, GoodArtCard } from "@/components/ui/GoodArtCard";

export function PreviewDialog() {
  const { t, toggleLocale } = useLanguage();
  const {
    modal,
    stepModal,
    stepModalCategory,
    canStepCategory,
    toggleAlternateView,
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
      dialog.querySelector<HTMLButtonElement>("#close")?.focus({ preventScroll: true });
    } else if (!modal.open && dialog.open) {
      dialog.close();
      lastTriggerRef.current?.focus({ preventScroll: true });
    }
  }, [modal.open]);

  const activeGoodsList = getActiveGoodList();
  const activeTicket = ticketViews[modal.index] ?? ticketViews[0];
  const activeRetabloPhoto =
    pulsoContent.retablo.photos[modal.index] ?? pulsoContent.retablo.photos[0];
  const activeGood = activeGoodsList[modal.index] ?? activeGoodsList[0];
  const totalCount =
    modal.mode === "ticket"
      ? ticketViews.length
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
            return ticketViews[idx]?.asset;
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

  const { dialog, retablo, special } = pulsoContent;
  const isRetabloModal = modal.mode === "retablo";
  const isTicketModal = modal.mode === "ticket";
  const previousLabel = isRetabloModal ? retablo.prevPhotoAria : dialog.prevImageAria;
  const nextLabel = isRetabloModal ? retablo.nextPhotoAria : dialog.nextImageAria;
  const ticketSide = t(activeTicket.isBack ? special.back : special.front);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onCancel={(event) => {
        event.preventDefault();
        closeModal();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeModal();
        }
      }}
    >
      <div
        className="modal-shell"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            closeModal();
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
                  ? t(activeTicket.name)
                  : modal.mode === "retablo"
                    ? t(retablo.kickerLabel)
                    : activeGood
                      ? t(activeGood.name)
                      : "")}
            </h3>
            <button
              type="button"
              className="modal-lang"
              onClick={toggleLocale}
              aria-label={t(pulsoContent.header.langToggleAria)}
            >
              <span>JP</span> / <span>ES</span>
            </button>
            <button
              id="close"
              type="button"
              aria-label={t(dialog.closeAria)}
              onClick={closeModal}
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
                  unoptimized={isTicketModal || asset.unoptimized}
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
              if (e.touches.length !== 1) {
                touchStart.current = null;
                return;
              }
              const touch = e.touches[0];
              touchStart.current = { x: touch.clientX, y: touch.clientY };
            }}
            onTouchCancel={() => { touchStart.current = null; }}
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
                <button
                  type="button"
                  className="ticket-side-toggle"
                  aria-label={t(activeTicket.isBack ? special.showFront : special.showBack)}
                  onClick={() => stepModal(activeTicket.isBack ? -1 : 1)}
                >
                  <Image
                    className="ticket-preview"
                    src={activeTicket.asset.src}
                    alt={`${t(activeTicket.name)} · ${ticketSide}`}
                    width={activeTicket.asset.width}
                    height={activeTicket.asset.height}
                    loading="eager"
                    unoptimized
                  />
                </button>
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
                      alt={t(activeGood.description)}
                      overrideAsset={
                        modal.alternateView && activeGood.alternateAsset
                          ? activeGood.alternateAsset
                          : undefined
                      }
                    />
                    {activeGood.alternateAsset && (
                      <div className="modal-head-row">
                        <button
                          type="button"
                          className="flip-btn"
                          onClick={toggleAlternateView}
                        >
                          {t(
                            modal.alternateView
                              ? pulsoContent.goods.perspectiveView
                              : pulsoContent.goods.frontView,
                          )}
                        </button>
                      </div>
                    )}
                    <ProductPrice item={activeGood} />
                    {(activeGood.category === "post" || activeGood.category === "bag") && (
                      <p className="design-caption">{t(activeGood.description)}</p>
                    )}
                  </>
                )
              ))}
          </div>

          <div className="arrows">
            <button
              id="prev"
              type="button"
              disabled={!canStepPrev}
              aria-label={t(previousLabel)}
              onClick={() => stepModal(-1)}
            >
              ←
            </button>
            <span id="num" aria-live="polite">
              {isTicketModal && `${ticketSide} · `}
              {formatTwoDigitCounter(modal.index, totalCount)}
            </span>
            <button
              id="next"
              type="button"
              disabled={!canStepNext}
              aria-label={t(nextLabel)}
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
