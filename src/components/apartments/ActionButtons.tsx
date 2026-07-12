"use client";

import { useState } from "react";
import { Heart, Share2, Phone, MessageCircle, Check } from "lucide-react";

export function ActionButtons({ name }: { name: string }) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: name, url: window.location.href });
      } catch {
        // user cancelled share sheet
      }
    } else if (typeof navigator !== "undefined") {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href="https://wa.me/97145550182"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
      >
        <MessageCircle size={16} /> WhatsApp
      </a>
      <a
        href="tel:+97145550182"
        className="flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary"
      >
        <Phone size={16} /> Call Now
      </a>
      <button
        onClick={() => setSaved((s) => !s)}
        className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-alt"
      >
        <Heart size={16} className={saved ? "fill-accent text-accent" : ""} />
        {saved ? "Saved" : "Save"}
      </button>
      <button
        onClick={handleShare}
        className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-alt"
      >
        {copied ? <Check size={16} className="text-accent" /> : <Share2 size={16} />}
        {copied ? "Link copied" : "Share"}
      </button>
    </div>
  );
}
