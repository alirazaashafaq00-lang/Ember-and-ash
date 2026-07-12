# Ember & Ash — frontend

A wood-fire restaurant site, frontend-only for now (no database or auth
wired up yet — that comes next, with MongoDB).

## What's here

- `app/` — Home, Menu, Reservations, Contact pages (Next.js App Router)
- `components/ui/` — Navbar, Footer, HeroSection, MenuCard, ReservationForm,
  Testimonials, LoadingSpinner
- `lib/data.ts` — static menu items, testimonials and restaurant info
  (stand-in for the database, easy to swap for MongoDB queries later)
- `types/index.ts` — shared TypeScript types

## Design

Custom palette (`char`, `ash`, `ember`, `brass`, `ink`, `smoke` in
`tailwind.config.js`), Fraunces for display type, Public Sans for body,
IBM Plex Mono for prices/labels. Menu items render as ticket/order-chit
cards (`.ticket` in `globals.css`), and section headers use a hand-drawn
"burn line" underline instead of a plain rule.

## Run locally

```bash
npm install
npm run dev
```

## Next steps (backend)

- Add MongoDB connection in `lib/db.ts`
- Replace `lib/data.ts` reads with real queries
- Wire `ReservationForm` and the contact form to API routes
- Add auth for the admin dashboard (menu + orders management)
