"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URLS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function WhatsappFab() {
  const [bounce, setBounce] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setBounce(false), 1200);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <a
      href={WHATSAPP_URLS.interest}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed right-4 bottom-4 z-[100] flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:outline-none sm:right-6 sm:bottom-6",
        bounce && "animate-bounce"
      )}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="size-7" strokeWidth={2} />
    </a>
  );
}
