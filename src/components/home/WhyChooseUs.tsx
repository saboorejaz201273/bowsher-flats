"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeDollarSign,
  Users,
  Lock,
  Headphones,
  CalendarRange,
  Building2,
  CreditCard,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/shared/Container";
import { whyChooseUs } from "@/data/content";

const icons = [ShieldCheck, BadgeDollarSign, Users, Lock, Headphones, CalendarRange, Building2, CreditCard];

export function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why renters trust us"
          title="Why Choose Domus"
          description="Renting a home shouldn't feel like a gamble. Here's what we handle for you."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.08 }}
                className="rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-lg"
              >
                <motion.span
                  whileHover={{ rotate: -8, scale: 1.08 }}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"
                >
                  <Icon size={22} />
                </motion.span>
                <h3 className="mt-4 font-display text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
