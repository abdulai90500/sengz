"use client";

import { useState } from "react";
import PurchaseModal from "@/components/PurchaseModal";
import { Ticket } from "lucide-react";

interface Props {
  eventId: string;
  eventTitle: string;
  price: number;
  currency: string;
  soldOut: boolean;
}

export default function EventDetailClient({ eventId, eventTitle, price, currency, soldOut }: Props) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        disabled={soldOut}
        className={soldOut ? "w-full py-3 rounded-xl font-bold text-sm text-center bg-gray-800 text-gray-500 cursor-not-allowed" : "btn-gold w-full justify-center py-3 text-base"}
      >
        <Ticket className="w-4 h-4" />
        {soldOut ? "Sold Out" : price === 0 ? "Get Free Ticket" : "Buy Ticket"}
      </button>

      {showModal && (
        <PurchaseModal
          eventId={eventId}
          eventTitle={eventTitle}
          price={price}
          currency={currency}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
