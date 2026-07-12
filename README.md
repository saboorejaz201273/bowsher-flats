# Domus — Apartment Rental Website (Frontend)

A premium, fully responsive apartment rental website built with Next.js (App Router), TypeScript,
Tailwind CSS v4, and Framer Motion. This is the **public-facing frontend**, wired to mock data —
no backend yet (that comes in a later round).

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4 (CSS-based theme, see `src/app/globals.css`)
- Framer Motion (animations)
- next-themes (dark / light mode)
- lucide-react (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To create a production build:

```bash
npm run build
npm start
```

## Pages Included

- `/` — Home (hero, search, featured apartments, categories, why-choose-us, popular locations,
  how-it-works, amenities, testimonials, blog preview, CTA)
- `/apartments` — Listing page with filters (city, type, bedrooms, bathrooms, price, amenities,
  availability), sort, grid/list view toggle, and pagination
- `/apartments/[id]` — Property details (gallery, description, amenities, specifications, floor
  plan placeholder, nearby schools/hospitals/shopping, map embed, availability calendar, book-visit
  form, WhatsApp/Call/Share/Save actions)
- `/about` — Company story, mission, vision, team, animated stats counter
- `/services` — Apartment rental, property management, tenant support, relocation, corporate
  housing, consultation
- `/contact` — Contact form, map embed, office details, WhatsApp button
- `/login` — Login / Signup UI (mock — no real auth wired up yet)
- `/blog` and `/blog/[id]` — Blog listing and post detail
- `/privacy`, `/terms` — Placeholder legal pages

## Design Tokens

Defined in `src/app/globals.css`:

- Primary: `#2563EB`
- Secondary: `#0F172A`
- Accent: `#14B8A6`
- Display font: Poppins · Body font: Inter

Dark mode uses the `.dark` class on `<html>`, toggled via `next-themes` (see the sun/moon icon in
the navbar).

## Data

All apartments, cities, testimonials, and blog posts are mock data in `src/data/`. Swap these for
real API calls once the backend is ready — the component props are already typed (`src/types/index.ts`)
so the switch should be mostly plug-and-play.

## Notes

- Images are pulled from Unsplash by URL for now — replace with real listing photos before going live.
- The map embeds use the no-API-key Google Maps `output=embed` trick — fine for development, but
  swap in a proper Google Maps JavaScript API + key for production if you need custom markers/pins.
- Login/Signup, contact form, and book-a-visit form are UI-only right now (no server calls yet).

## Next Steps (later rounds)

- Wire up Node.js/Express/MongoDB backend (auth, listings CRUD, bookings)
- User / Agent / Admin dashboards
- Real payments integration
