"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const cities = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"];
const types = ["Any Type", "Luxury", "Studio", "Family", "Furnished", "Pet Friendly", "Budget", "Student Housing", "Penthouse"];

export function SearchBox() {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [price, setPrice] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (type && type !== "Any Type") params.set("type", type);
    if (bedrooms) params.set("bedrooms", bedrooms);
    if (price) params.set("price", price);
    router.push(`/apartments?${params.toString()}`);
  };

  return (
    <div className="glass-panel relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 gap-3 rounded-2xl p-4 shadow-xl sm:grid-cols-2 lg:grid-cols-5 lg:items-end lg:rounded-full lg:p-3">
      <Field label="City">
        <select value={city} onChange={(e) => setCity(e.target.value)} className="select-field">
          <option value="">Any city</option>
          {cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </Field>

      <Field label="Apartment Type">
        <select value={type} onChange={(e) => setType(e.target.value)} className="select-field">
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </Field>

      <Field label="Bedrooms">
        <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} className="select-field">
          <option value="">Any</option>
          <option value="0">Studio</option>
          <option value="1">1 Bedroom</option>
          <option value="2">2 Bedrooms</option>
          <option value="3">3 Bedrooms</option>
          <option value="4">4+ Bedrooms</option>
        </select>
      </Field>

      <Field label="Price Range">
        <select value={price} onChange={(e) => setPrice(e.target.value)} className="select-field">
          <option value="">Any budget</option>
          <option value="0-5000">Under AED 5,000</option>
          <option value="5000-10000">AED 5,000 – 10,000</option>
          <option value="10000-15000">AED 10,000 – 15,000</option>
          <option value="15000-99999">AED 15,000+</option>
        </select>
      </Field>

      <button
        onClick={handleSearch}
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-white transition-transform hover:scale-[1.02] hover:bg-primary-dark lg:h-11"
      >
        <Search size={18} />
        Search
      </button>

      <style jsx>{`
        .select-field {
          width: 100%;
          background: transparent;
          font-size: 0.875rem;
          color: var(--foreground);
          outline: none;
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1 rounded-xl px-3 py-1.5 lg:border-r lg:border-border/60 lg:last-of-type:border-r-0">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">{label}</span>
      {children}
    </label>
  );
}
