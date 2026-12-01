# CampusConnect

A modern, responsive SaaS landing page and event discovery platform for college campuses — featuring real-time seat availability, category filtering, instant QR event passes, and an organizer dashboard preview.

## Live Website

**Direct Link:** [https://alphabroishere.github.io/CampusConnect---Discover.-Register.-Experience/](https://alphabroishere.github.io/CampusConnect---Discover.-Register.-Experience/)

> Deployed automatically from `main` via GitHub Actions (`.github/workflows/deploy.yml`).

## Project Structure

```text
campusconnect/
├── public/                        # Static public assets
├── src/
│   ├── components/
│   │   ├── common/                # Shared UI primitives (BrandLogo, QRCodeSVG, ScrollToTop)
│   │   ├── layout/                # Application shell (Navbar, Footer)
│   │   ├── cards/                 # Reusable cards (EventCard, CategoryCard, FeatureCard)
│   │   └── sections/              # Landing page sections (Hero, Statistics, FeaturedEvents, etc.)
│   ├── context/                   # Global React contexts (ThemeContext, useTheme)
│   ├── data/                      # Realistic mock datasets (mockData.ts)
│   ├── pages/                     # Route-level pages (HomePage, EventsPage, EventDetailPage, AuthPage, OrganizerPage)
│   ├── routes/                    # Centralized route definitions (AppRoutes.tsx)
│   ├── styles/                    # Global Tailwind CSS & custom animations (index.css)
│   ├── types/                     # Shared TypeScript interfaces & types (index.ts)
│   ├── App.tsx                    # Root layout & providers
│   └── main.tsx                   # Application entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Type-check with TypeScript and build for production
- `npm run lint` — Run `oxlint` across the project
- `npm run preview` — Preview the production build locally
