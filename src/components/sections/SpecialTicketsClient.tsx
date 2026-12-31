"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";
import { clampIndex } from "@/lib/goodsNavigation";

export function SpecialTicketsClient() {
  const { t } = useLanguage();
  const { special } = pulsoContent;
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileFlipped, setMobileFlipped] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const count = special.tickets.length;
  const activeTicket = special.tickets[activeIndex] ?? special.tickets[0];

  const selectTicket = (nextIndex: number) => {
    const clamped = clampIndex(nextIndex, count);
    setActiveIndex(clamped);
    setMobileFlipped(false);
  };

  return (
    <div className="tickets-block">
      <div
        className="trio-viewport"
        onTouchStart={(e) => {
          touchStart.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
          };
        }}
        onTouchEnd={(e) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const touch = e.changedTouches[0];
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            selectTicket(activeIndex + (dx < 0 ? 1 : -1));
          }
        }}
      >
        <div
          className="trio"
          style={
            {
              "--ticket-idx": activeIndex,
            } as React.CSSProperties
          }
        >
          {special.tickets.map((ticket, index) => {
            const isActiveMobile = index === activeIndex;
            const isFlipped = isActiveMobile && mobileFlipped;

            return (
              <button
                key={ticket.id}
                type="button"
                className={`ticket-card${isActiveMobile ? " is-active" : ""}${isFlipped ? " is-flipped" : ""}`}
                aria-label={`${ticket.numberLabel} ${t(ticket.name)} (${t(
                  isFlipped ? special.sideBack : special.sideFront,
                )})`}
                aria-pressed={isFlipped}
                onClick={() => {
                  if (
                    typeof window !== "undefined" &&
                    window.innerWidth <= 760
                  ) {
                    if (isActiveMobile) {
                      setMobileFlipped((prev) => !prev);
                    } else {
                      selectTicket(index);
                    }
                  } else {
                    setMobileFlipped((prev) =>
                      index === activeIndex ? !prev : true,
                    );
                    setActiveIndex(index);
                  }
                }}
              >
                <span className="ticket-inner">
                  <span className="ticket-face ticket-front">
                    <Image
                      alt={`${ticket.numberLabel} · ${t(ticket.name)}`}
                      src={ticket.asset.src}
                      width={ticket.asset.width}
                      height={ticket.asset.height}
                      loading="lazy"
                      sizes="(max-width: 760px) 230px, 210px"
                      quality={90}
                    />
                  </span>
                  <span
                    className="ticket-face ticket-back"
                    aria-hidden={!isFlipped}
                  >
                    <span className="ticket-back-frame">
                      <span className="ticket-back-title">
                        {special.backKicker}
                      </span>
                      <span className="ticket-back-copy">
                        {t(special.backBody)}
                      </span>
                      <Image
                        src="/assets/flower.svg"
                        alt=""
                        width={42}
                        height={39}
                        unoptimized
                        className="ticket-back-flower"
                      />
                      <span className="ticket-back-gracias">GRACIAS</span>
                      <span className="ticket-back-thanks">
                        {t(special.backThanks)}
                      </span>
                      <span className="ticket-back-trim" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="ticket-mobile-controls">
        <div className="ticket-mobile-nav">
          <button
            type="button"
            className="ticket-step-btn"
            disabled={activeIndex === 0}
            aria-label={t(special.prevAria)}
            onClick={() => selectTicket(activeIndex - 1)}
          >
            ‹
          </button>
          <span className="ticket-mobile-label">
            {activeTicket.numberLabel}　{t(activeTicket.name)}
          </span>
          <button
            type="button"
            className="ticket-step-btn"
            disabled={activeIndex >= count - 1}
            aria-label={t(special.nextAria)}
            onClick={() => selectTicket(activeIndex + 1)}
          >
            ›
          </button>
        </div>

        <div className="ticket-dots">
          {special.tickets.map((ticket, index) => (
            <button
              key={ticket.id}
              type="button"
              className={`ticket-dot${index === activeIndex ? " active" : ""}`}
              aria-label={`${ticket.numberLabel} ${t(ticket.name)}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => selectTicket(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
