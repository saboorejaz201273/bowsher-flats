"use client";

import { motion } from "framer-motion";
import {
  Waves,
  Dumbbell,
  ParkingCircle,
  ShieldCheck,
  Wifi,
  Wind,
  DoorOpen,
  Trees,
  ArrowUpDown,
  Baby,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/shared/Container";
import { amenitiesList } from "@/data/content";

const iconMap: Record<string, typeof Waves> = {
  "Swimming Pool": Waves,
  Gym: Dumbbell,
  Parking: ParkingCircle,
  Security: ShieldCheck,
  WiFi: Wifi,
  "Air Conditioning": Wind,
  Balcony: DoorOpen,
  Garden: Trees,
  Elevator: ArrowUpDown,
  "Kids Play Area": Baby,
};

export function Amenities() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Every listing, checked"
          title="Featured Amenities"
          description="The comforts our tenants ask for most, available across the majority of our listings."
          align="center"
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {amenitiesList.map((amenity, i) => {
            const Icon = iconMap[amenity];
            return (
              <motion.div
                key={amenity}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: (i % 5) * 0.06 }}
                className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-background p-6 text-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Icon size={20} />
                </span>
                <span className="text-sm font-medium text-foreground">{amenity}</span>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
