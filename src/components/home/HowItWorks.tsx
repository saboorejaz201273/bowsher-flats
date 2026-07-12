"use client";

import { motion } from "framer-motion";
import { Container, SectionHeading } from "@/components/shared/Container";
import { howItWorks } from "@/data/content";

export function HowItWorks() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="The process"
          title="How It Works"
          description="Four steps stand between you and move-in day."
          align="center"
        />

        <div className="relative mt-16">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-border lg:left-1/2 lg:block" />
          <div className="space-y-10 lg:space-y-16">
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className={`relative flex flex-col gap-4 pl-16 lg:w-1/2 lg:pl-0 ${
                  i % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:ml-auto lg:pl-16"
                }`}
              >
                <span
                  className={`absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display text-sm font-semibold text-white lg:left-auto ${
                    i % 2 === 0 ? "lg:-right-6" : "lg:-left-6"
                  }`}
                >
                  {step.step}
                </span>
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
