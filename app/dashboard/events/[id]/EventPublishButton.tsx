"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Globe, EyeOff } from "lucide-react";

interface Props {
  eventId: string;
  currentStatus: string;
}

export default function EventPublishButton({ eventId, currentStatus }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const isPublished = currentStatus === "PUBLISHED";

  const toggle = async () => {
    setLoading(true);
    try {
      await fetch(`/api/events/${eventId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: isPublished ? "DRAFT" : "PUBLISHED" }),
      });
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={isPublished ? "btn-outline py-2 text-xs" : "btn-gold py-2 text-xs"}
    >
      {loading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : isPublished ? (
        <><EyeOff className="w-3.5 h-3.5" /> Unpublish</>
      ) : (
        <><Globe className="w-3.5 h-3.5" /> Publish</>
      )}
    </button>
  );
}
