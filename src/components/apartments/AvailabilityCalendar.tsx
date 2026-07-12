"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function getMonthMatrix(year: number, month: number) {
  const first = new Date(year, month, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array.from({ length: startDay }).map(() => null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function AvailabilityCalendar({ apartmentId }: { apartmentId: string }) {
  const today = new Date();
  const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState<number | null>(null);

  // Deterministic mock "booked" days based on apartment id, so it's stable per property.
  const bookedDays = useMemo(() => {
    const seed = apartmentId.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const days = new Set<number>();
    for (let i = 0; i < 5; i++) days.add(((seed + i * 7) % 27) + 1);
    return days;
  }, [apartmentId]);

  const cells = getMonthMatrix(cursor.getFullYear(), cursor.getMonth());
  const monthLabel = cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const isPast = (day: number) => {
    const d = new Date(cursor.getFullYear(), cursor.getMonth(), day);
    return d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
          aria-label="Previous month"
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface-alt"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="font-display text-sm font-semibold text-foreground">{monthLabel}</span>
        <button
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
          aria-label="Next month"
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface-alt"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-muted">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <span key={i} />;
          const booked = bookedDays.has(day) || isPast(day);
          return (
            <button
              key={i}
              disabled={booked}
              onClick={() => setSelected(day)}
              className={`flex h-9 items-center justify-center rounded-lg text-sm transition-colors ${
                booked
                  ? "cursor-not-allowed text-muted/40 line-through"
                  : selected === day
                  ? "bg-primary font-semibold text-white"
                  : "text-foreground hover:bg-surface-alt"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs text-muted">
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-primary" /> Selected</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-muted/40" /> Unavailable</span>
      </div>
    </div>
  );
}
