"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Bed, Bath, Ruler, Star, Heart, Eye } from "lucide-react";
import { Apartment } from "@/types";
import { formatCurrency } from "@/lib/utils";

export function ApartmentCard({ apartment, index = 0 }: { apartment: Apartment; index?: number }) {
  const [saved, setSaved] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={apartment.image}
          alt={apartment.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {apartment.type}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setSaved((s) => !s)}
              aria-label="Save to favorites"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-secondary shadow-sm transition-transform hover:scale-110"
            >
              <Heart size={16} className={saved ? "fill-accent text-accent" : ""} />
            </button>
            <Link
              href={`/apartments/${apartment.id}`}
              aria-label="Quick view"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-secondary shadow-sm transition-transform hover:scale-110"
            >
              <Eye size={16} />
            </Link>
          </div>
        </div>
        {!apartment.available && (
          <div className="absolute inset-x-0 bottom-0 bg-secondary/90 px-3 py-1.5 text-center text-xs font-semibold text-white">
            Currently Unavailable
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">{apartment.name}</h3>
            <p className="text-sm text-muted">{apartment.location}, {apartment.city}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-foreground">
            <Star size={14} className="fill-accent text-accent" />
            {apartment.rating}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4 text-sm text-muted">
          <span className="flex items-center gap-1"><Bed size={15} /> {apartment.bedrooms === 0 ? "Studio" : apartment.bedrooms}</span>
          <span className="flex items-center gap-1"><Bath size={15} /> {apartment.bathrooms}</span>
          <span className="flex items-center gap-1"><Ruler size={15} /> {apartment.area} sqft</span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <div>
            <span className="font-display text-xl font-semibold text-primary">{formatCurrency(apartment.rent)}</span>
            <span className="text-sm text-muted"> /month</span>
          </div>
          <Link
            href={`/apartments/${apartment.id}`}
            className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
