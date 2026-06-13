# LUMINA — Premium Streaming Platform

LUMINA is a high-performance, premium movie streaming platform built with React 19, Vite, and Tailwind CSS 4. This project is an MVP (Phase 1) demonstrating a full SPA streaming experience.

## Features (Phase 1)

- **SPA Routing**: 12+ routes including Home, Browse, Movies, TV Shows, My List, and specialized content pages.
- **Dynamic Content**: 7 content rows on Home (Trending, New Releases, Popular, TV Series, Continue Watching, Recommended, Top 10).
- **Interactive UI**: Movie cards with hover previews, progress bars, and rank numbering for Top 10.
- **Theme Support**: Full Dark and Light theme toggle with Tailwind CSS 4.
- **Mock Service**: Robust mock data system for movies, series, and subscription plans.
- **Legal Compliance**: Integrated Cookie Banner, Privacy Policy, and Terms of Service.

## Tech Stack

- **Frontend**: React 19, Vite 6, TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand 5
- **Routing**: React Router 7
- **Icons**: Lucide React
- **Player**: React Player

## Project Structure (Feature-Sliced Design inspired)

- `src/app/`: Application-wide providers and styles.
- `src/pages/`: Page components for each route.
- `src/widgets/`: Large UI blocks (Header, Footer, MovieCarousel).
- `src/features/`: Interactive user features (ThemeToggle, CookieBanner).
- `src/entities/`: Domain entities and components (MovieCard).
- `src/shared/`: Reusable UI components and utilities.
- `src/services/`: API and mock data services.
- `src/data/`: Static assets and mock data.

## Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm

### Installation

```bash
npm install
```

### Development

Start the development server with mock data enabled:

```bash
VITE_USE_MOCK=true npm run dev
```

### Build

Verify the production build:

```bash
npm run build
```

## Documentation

- [JULES_TZ.md](./JULES_TZ.md) - Main Technical Specification
- [TZ_DESIGN.md](./TZ_DESIGN.md) - Design System & UI Specs
- [TZ_STACK.md](./TZ_STACK.md) - Technical Stack
- [TZ_LEGAL.md](./TZ_LEGAL.md) - Compliance & Legal Requirements
- [TZ_MEDIA.md](./TZ_MEDIA.md) - Media Assets & Guidelines
