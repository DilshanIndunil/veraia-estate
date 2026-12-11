# Veraia

A serene, quiet-luxury hilltop estate website built for **Veraia**, a limestone sanctuary perched on Hanthana Ridge in the Kandy Highlands of Sri Lanka. Crafted with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4** in a **Honed Travertine, Mist Alabaster & Warm Charcoal** aesthetic.

**Live Production Site:** [https://veraia-estate.vercel.app](https://veraia-estate.vercel.app/)

---

## About Veraia

**Veraia** (*"Where quiet luxury meets open skies"*, Est. 2016) sits on six terraced acres along Hanthana Ridge, 30 minutes above Kandy. Shaped by hand-trowelled lime plaster, reclaimed jakwood, harvest-led highland dining, a 22-metre heated infinity garden pool, and restorative travertine thermal rituals.

- **Location:** Hanthana Ridge Road, Kandy 20000, Sri Lanka (`7.2906° N, 80.6337° E`)
- **Phone & WhatsApp:** `+94 81 223 9410`
- **Email:** `hello@veraiaestate.lk` / `reservations@veraiaestate.lk`
- **Check-in / Check-out:** Check-in `2:00 PM` · Check-out `11:00 AM`

---

## Screenshots

### Desktop — Limestone Hilltop Hero
![Veraia Estate Kandy Highlands Desktop Hero](docs/screenshots/desktop-hero.png)

### Desktop — Cantilevered Ridge Suites
![Veraia Estate Suites Collection](docs/screenshots/desktop-suites.png)

### Mobile — Portrait Hero (`390×844`)
<p align="center">
  <img src="docs/screenshots/mobile-hero.png" alt="Veraia Estate Mobile View" width="340" />
</p>

---

## Key Highlights

- **Complete Multi-Page Experience:** Home, Cantilevered Suites (`/suites`), Estate Rooms (`/rooms`), Seasonal Dining (`/dining`), Restorative Wellness (`/wellness`), Highland Experiences (`/experiences`), Private Gatherings & Estate Buyouts (`/gatherings`), Curated Gallery (`/gallery`), Estate Journal (`/journal` + `/journal/[slug]`), About & 2016–2026 Timeline (`/about`), Contact (`/contact`), and Legal pages (`/privacy`, `/terms`).
- **Quiet-Luxury Editorial UI:** Oversized **Instrument Serif** & **Inter** display masthead, floating frosted-glass navigation pills, interactive architectural hotspot pins, and a live featured-suite preview card (*The Tea Ridge Suite — 62 m²*).
- **Curated Highland Storytelling:** Four dining spaces (*The Garden Pavilion*, *The Veraia Table*, *The Sunset Veranda*, *The Morning Conservatory*), daily wellness rituals, and regional excursions across Hanthana and Victoria Reservoir.
- **Responsive Design:** Dedicated mobile estate photography and clean responsive layouts across desktop, tablet, and mobile viewports.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 + Custom CSS Design Tokens
- **Icons:** Lucide React
- **Fonts:** Instrument Serif & Inter (`next/font/google`)
- **Hosting:** Vercel

---

## Running Locally

### Prerequisites
- **Node.js 18.18+** (or Node.js 20 / 22 LTS)
- **npm** (included with Node.js)

### 1. Clone the repository
```bash
git clone https://github.com/DilshanIndunil/veraia-estate.git
cd veraia-estate
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production build & preview
```bash
npm run build
npm run start
```

---

## Deployment

This repository is configured for **Vercel**. Every push to the `main` branch automatically builds and deploys to [https://veraia-estate.vercel.app](https://veraia-estate.vercel.app/).
