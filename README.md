# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-end cinematic streaming platform built from scratch, delivering a world-class user experience inspired by industry leaders like Apple TV+, Netflix, and Kinopoisk.

## 🚀 Phase 1 MVP Features

- **Cinematic UI/UX:** Dark-first design with fluid animations and responsive layouts.
- **Full SPA Routing:** 12+ functional routes including Home, Movies, Series, Detail, Watch, and more.
- **Original Brand:** Custom purple-accented visual identity (not a red-brand clone).
- **Home Hub:** 7 specialized content rows including "Trending Now", "Top 10 Global", and "Continue Watching".
- **Dynamic Catalog:** Advanced filtering by genre, year, and rating (Phase 2).
- **Responsive Navigation:** Desktop header + Mobile bottom navigation for a native feel.
- **Theme System:** Seamless Dark and Light mode support with persistency.
- **Legal Compliance:** Integrated cookie banner, privacy policy, and terms of service.
- **Mock Services:** High-performance mock API with simulated network latency.

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript 5
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 4
- **Routing:** React Router 7
- **State Management:** Zustand 5 (Auth, Theme, Favorites)
- **Icons:** Lucide React
- **Player:** React Player (MP4 Support)

## 📁 Architecture (FSD-lite)

```
src/
  app/           # Router, Global Providers (Theme, Auth)
  pages/         # Route views (Home, Movies, Detail, etc.)
  widgets/       # Complex UI blocks (Header, HeroBanner, MovieCarousel)
  features/      # Business logic components (CookieBanner)
  entities/      # Domain entities (Future use)
  shared/        # UI primitives, Utils, Hooks
  data/          # Mock data (20+ Movies, 10+ Series)
  services/      # API services (Mock only in MVP)
  types/         # Global TypeScript definitions
  hooks/         # Custom React hooks & Global Stores
```

## 🚥 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create environment file (Optional - already scaffolded)
# cp .env.example .env
```

### Development

```bash
# Start development server
npm run dev
```

### Build

```bash
# Type-check and build for production
npm run build
```

## 📜 Documentation Index

| File | Description |
|------|-------------|
| [JULES_TZ.md](./JULES_TZ.md) | Main project specification |
| [TZ_DESIGN.md](./TZ_DESIGN.md) | Design system and UI references |
| [TZ_STACK.md](./TZ_STACK.md) | Full technology stack overview |
| [TZ_LEGAL.md](./TZ_LEGAL.md) | Legal and compliance details |
| [TZ_MEDIA.md](./TZ_MEDIA.md) | Media asset rules and sources |

---
*LUMINA is a demonstration project. Content used is for illustrative purposes only.*
