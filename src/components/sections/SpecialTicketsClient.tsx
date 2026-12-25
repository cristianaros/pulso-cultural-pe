"use client";

import Image from "next/image";
import { usePreviewModal } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";

export function SpecialTicketsClient() {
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
            alt={ticket.numberLabel}
            src={ticket.asset.src}
            width={ticket.asset.width}
            height={ticket.asset.height}
            loading="eager"
            sizes="272px"
            quality={90}
          />
        </button>
      ))}
    </div>
  );
}
