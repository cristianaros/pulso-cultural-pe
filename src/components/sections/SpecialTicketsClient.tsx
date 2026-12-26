"use client";

import Image from "next/image";
import { useLanguage, usePreviewModal } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";

export function SpecialTicketsClient() {
  const { t } = useLanguage();
  const { openTicket } = usePreviewModal();

  return (
    <div className="trio">
      {pulsoContent.special.tickets.map((ticket, index) => (
        <button
          key={ticket.id}
          type="button"
          onClick={() => openTicket(index)}
        >
          <Image
            alt={`${ticket.numberLabel} · ${t(ticket.name)}`}
            src={ticket.asset.src}
            width={ticket.asset.width}
            height={ticket.asset.height}
            loading="lazy"
            sizes="272px"
            quality={90}
          />
        </button>
      ))}
    </div>
  );
}
