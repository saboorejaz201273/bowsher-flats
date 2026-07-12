"use client";

import { amenitiesList } from "@/data/content";

export interface Filters {
  city: string;
  type: string;
  bedrooms: string;
  bathrooms: string;
  minPrice: number;
  maxPrice: number;
  amenities: string[];
  availableOnly: boolean;
}

const cities = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"];
const types = ["Luxury", "Studio", "Family", "Furnished", "Pet Friendly", "Budget", "Student Housing", "Penthouse"];

export function FiltersSidebar({
  filters,
  onChange,
  onReset,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  onReset: () => void;
}) {
  const toggleAmenity = (a: string) => {
    const next = filters.amenities.includes(a)
      ? filters.amenities.filter((x) => x !== a)
      : [...filters.amenities, a];
    onChange({ ...filters, amenities: next });
  };

  return (
    <aside className="h-fit rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-foreground">Filters</h3>
        <button onClick={onReset} className="text-xs font-semibold text-primary hover:underline">
          Reset all
        </button>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-muted">Location</label>
          <select
            value={filters.city}
            onChange={(e) => onChange({ ...filters, city: e.target.value })}
            className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="">Any city</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-muted">Property Type</label>
          <select
            value={filters.type}
            onChange={(e) => onChange({ ...filters, type: e.target.value })}
            className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="">Any type</option>
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-muted">Bedrooms</label>
            <select
              value={filters.bedrooms}
              onChange={(e) => onChange({ ...filters, bedrooms: e.target.value })}
              className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            >
              <option value="">Any</option>
              <option value="0">Studio</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4+</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-muted">Bathrooms</label>
            <select
              value={filters.bathrooms}
              onChange={(e) => onChange({ ...filters, bathrooms: e.target.value })}
              className="mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            >
              <option value="">Any</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4+</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-muted">
            Price Range (AED/month)
          </label>
          <div className="mt-2 flex items-center gap-2">
            <input
              type="number"
              value={filters.minPrice}
              min={0}
              onChange={(e) => onChange({ ...filters, minPrice: Number(e.target.value) })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              placeholder="Min"
            />
            <span className="text-muted">–</span>
            <input
              type="number"
              value={filters.maxPrice}
              min={0}
              onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              placeholder="Max"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-muted">Amenities</label>
          <div className="mt-3 flex flex-wrap gap-2">
            {amenitiesList.map((a) => {
              const active = filters.amenities.includes(a);
              return (
                <button
                  key={a}
                  onClick={() => toggleAmenity(a)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted hover:border-primary/50"
                  }`}
                >
                  {a}
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-foreground">
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(e) => onChange({ ...filters, availableOnly: e.target.checked })}
            className="h-4 w-4 rounded border-border accent-primary"
          />
          Available now only
        </label>
      </div>
    </aside>
  );
}
