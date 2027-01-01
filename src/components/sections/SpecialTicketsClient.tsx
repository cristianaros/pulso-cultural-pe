"use client";

import Image from "next/image";
import { useLanguage, usePreviewModal } from "@/context/PulsoProviders";
import { pulsoContent } from "@/data/pulsoContent";

export function SpecialTicketsClient() {
  const { t } = useLanguage();
  const { openTicket } = usePreviewModal();
  const { special } = pulsoContent;

  return (
    <div className="trio">
      {special.tickets.map((ticket, index) => (
        <button
          key={ticket.id}
          type="button"
          className="ticket-card"
          aria-haspopup="dialog"
          aria-label={`${t(special.enlargeLabel)} · ${t(ticket.name)}`}
          onClick={() => openTicket(index)}
        >
          <Image
            alt=""
            src={ticket.asset.src}
            width={ticket.asset.width}
            height={ticket.asset.height}
            unoptimized
          />
        </button>
      ))}
    </div>
  );
}
