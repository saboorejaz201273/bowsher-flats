"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import { apartments } from "@/data/apartments";
import { ApartmentCard } from "@/components/shared/ApartmentCard";
import { FiltersSidebar, type Filters } from "./FiltersSidebar";

const PAGE_SIZE = 6;

const defaultFilters: Filters = {
  city: "",
  type: "",
  bedrooms: "",
  bathrooms: "",
  minPrice: 0,
  maxPrice: 25000,
  amenities: [],
  availableOnly: false,
};

export function ApartmentsListing() {
  const params = useSearchParams();

  const [filters, setFilters] = useState<Filters>(() => {
    const priceParam = params.get("price");
    let minPrice = 0;
    let maxPrice = 25000;
    if (priceParam) {
      const [min, max] = priceParam.split("-").map(Number);
      minPrice = min || 0;
      maxPrice = max || 25000;
    }
    return {
      city: params.get("city") ?? "",
      type: params.get("type") ?? "",
      bedrooms: params.get("bedrooms") ?? "",
      bathrooms: "",
      minPrice,
      maxPrice,
      amenities: [],
      availableOnly: false,
    };
  });

  const [sort, setSort] = useState("recommended");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = apartments.filter((a) => {
      if (filters.city && a.city !== filters.city) return false;
      if (filters.type && a.type !== filters.type) return false;
      if (filters.bedrooms) {
        const beds = Number(filters.bedrooms);
        if (beds === 4 ? a.bedrooms < 4 : a.bedrooms !== beds) return false;
      }
      if (filters.bathrooms) {
        const baths = Number(filters.bathrooms);
        if (baths === 4 ? a.bathrooms < 4 : a.bathrooms !== baths) return false;
      }
      if (a.rent < filters.minPrice || a.rent > filters.maxPrice) return false;
      if (filters.availableOnly && !a.available) return false;
      if (filters.amenities.length && !filters.amenities.every((am) => a.amenities.includes(am))) return false;
      return true;
    });

    switch (sort) {
      case "price-low":
        result = [...result].sort((a, b) => a.rent - b.rent);
        break;
      case "price-high":
        result = [...result].sort((a, b) => b.rent - a.rent);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result = [...result].reverse();
        break;
      default:
        break;
    }
    return result;
  }, [filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const updateFilters = (f: Filters) => {
    setFilters(f);
    setPage(1);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
      <div className="hidden lg:block">
        <FiltersSidebar filters={filters} onChange={updateFilters} onReset={() => updateFilters(defaultFilters)} />
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-secondary/60" onClick={() => setMobileFiltersOpen(false)} />
          <div className="relative ml-auto h-full w-[85%] max-w-sm overflow-y-auto bg-background p-4">
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-border"
              aria-label="Close filters"
            >
              <X size={18} />
            </button>
            <FiltersSidebar filters={filters} onChange={updateFilters} onReset={() => updateFilters(defaultFilters)} />
          </div>
        </div>
      )}

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4">
          <p className="text-sm text-muted">
            <span className="font-semibold text-foreground">{filtered.length}</span> apartments found
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal size={15} /> Filters
            </button>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>

            <div className="flex items-center rounded-full border border-border p-1">
              <button
                onClick={() => setView("grid")}
                aria-label="Grid view"
                className={`flex h-8 w-8 items-center justify-center rounded-full ${view === "grid" ? "bg-primary text-white" : "text-muted"}`}
              >
                <LayoutGrid size={15} />
              </button>
              <button
                onClick={() => setView("list")}
                aria-label="List view"
                className={`flex h-8 w-8 items-center justify-center rounded-full ${view === "list" ? "bg-primary text-white" : "text-muted"}`}
              >
                <List size={15} />
              </button>
            </div>
          </div>
        </div>

        {paged.length === 0 ? (
          <div className="mt-16 flex flex-col items-center text-center">
            <p className="font-display text-lg font-semibold text-foreground">No apartments match those filters</p>
            <p className="mt-2 text-sm text-muted">Try widening your price range or clearing a filter.</p>
            <button
              onClick={() => updateFilters(defaultFilters)}
              className="mt-4 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className={`mt-6 grid gap-6 ${
              view === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
            }`}
          >
            {paged.map((apt, i) => (
              <ApartmentCard key={apt.id} apartment={apt} index={i} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                  page === i + 1 ? "bg-primary text-white" : "border border-border text-muted hover:border-primary/50"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
