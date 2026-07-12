"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { SearchBox } from "./SearchBox";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary pb-28 pt-36 sm:pb-36 sm:pt-44">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury apartment interior with skyline view"
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/70 via-secondary/60 to-secondary" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur"
        >
          Verified rentals across the Emirates
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
        >
          Find Your Perfect Apartment Today
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-base text-white/70 sm:text-lg"
        >
          Browse verified apartments for rent with transparent pricing, premium amenities, and secure
          booking — every listing checked before it reaches you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="/apartments"
            className="flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-primary-dark"
          >
            Browse Apartments <ArrowRight size={18} />
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3 font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
          >
            <Phone size={16} /> Contact Agent
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative mt-14 px-6 lg:px-10"
      >
        <SearchBox />
      </motion.div>
    </section>
  );
}
