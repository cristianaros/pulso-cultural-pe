"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage, usePreviewModal } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import { GoodArtCard } from "@/components/ui/GoodArtCard";

export function PreviewDialog() {
  const { t } = useLanguage();
  const { modal, stepModal, closeModal, getActiveGoodList } = usePreviewModal();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [flippedItemKey, setFlippedItemKey] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modal.open && !dialog.open) {
      dialog.showModal();
    } else if (!modal.open && dialog.open) {
      dialog.close();
    }
  }, [modal.open]);

  useEffect(() => {
    if (!modal.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        stepModal(e.key === "ArrowLeft" ? -1 : 1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [modal.open, stepModal]);

  const activeGoodsList = getActiveGoodList();
  const activeTicket =
    pulsoContent.special.tickets[modal.index] ?? pulsoContent.special.tickets[0];
  const activeGood = activeGoodsList[modal.index] ?? activeGoodsList[0];
  const totalCount =
    modal.mode === "ticket"
      ? pulsoContent.special.tickets.length
      : activeGoodsList.length;

  const currentGoodKey = `${modal.category}:${modal.index}:${modal.open}`;
  const showBack = flippedItemKey === currentGoodKey;

  return (
    <dialog
      ref={dialogRef}
      onClose={closeModal}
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
        aria-label={pulsoContent.dialog.closeAria}
        onClick={closeModal}
      >
        ×
      </button>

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
                sizes="272px"
                quality={90}
              />
              <h3>
                {activeTicket.numberLabel} · {t(activeTicket.name)}
              </h3>
            </>
          ) : (
            activeGood && (
              <>
                <GoodArtCard
                  item={activeGood}
                  priority
                  overrideAsset={
                    showBack && activeGood.backAsset
                      ? activeGood.backAsset
                      : undefined
                  }
                />
                <div className="modal-head-row">
                  <h3>{t(activeGood.name)}</h3>
                  {activeGood.backAsset && (
                    <button
                      type="button"
                      className="flip-btn"
                      onClick={() =>
                        setFlippedItemKey((prev) =>
                          prev === currentGoodKey ? null : currentGoodKey
                        )
                      }
                    >
                      {t(
                        showBack
                          ? pulsoContent.goods.viewFrontLabel
                          : pulsoContent.goods.viewBackLabel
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
          aria-label={pulsoContent.dialog.prevAria}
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
          aria-label={pulsoContent.dialog.nextAria}
          onClick={() => stepModal(1)}
        >
          →
        </button>
      </div>
    </dialog>
  );
}
