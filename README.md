# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-performance, cinematic streaming platform frontend built with React 19, Vite, and Tailwind CSS 4. This MVP implements a full-featured SPA following the Feature-Sliced Design (FSD) architecture.

## 🚀 Quick Start

### Prerequisites
- Node.js (Latest LTS recommended)
- npm

### Installation
```bash
npm install
```

### Development
Start the development server with mock mode enabled:
```bash
# Mock data is enabled via VITE_USE_MOCK=true in .env
npm run dev
```

### Production Build
```bash
npm run build
```

## 🏗 Architecture (FSD-lite)

The project follows the `TZ_STACK.md` specification:

- **app/**: Global providers, layout, and entry point (`main.tsx`).
- **pages/**: Route-level components (Home, Movies, Series, Detail, Profile, etc.).
- **widgets/**: Complex UI blocks like `Header`, `Footer`, and `HeroBanner`.
- **features/**: User-facing features like `ThemeToggle`, `CookieBanner`, and `Search`.
- **entities/**: Domain-specific logic (e.g., `MovieCard`, `MovieCarousel`).
- **shared/**: Reusable UI atoms, constants, and utility functions (`cn`, `formatDuration`).
- **services/**: Mock API integration layer.
- **data/mocks/**: Static datasets for movies, series, and subscription plans.
- **types/**: Centralized TypeScript definitions.

## ✨ Features

- **Cinematic UI**: Custom "LUMINA" branding with premium dark/light mode support.
- **Dynamic Content Rows**:
  - Trending, New Releases, Popular.
  - **Continue Watching**: Displays watch progress bars.
  - **Top 10 Global**: Custom numbering UI for trending items.
- **Full SPA Routing**: 16+ routes including Browse, My List, Search, Watch, and Account Management.
- **Legal Compliance**: Cookie consent banner, Privacy Policy, and Terms of Service.
- **Mock Service Layer**: Fully functional demo mode with zero backend dependencies.
- **Performance**: Optimized rendering with React 19 and Tailwind CSS 4.

## 📜 Documentation

Detailed specifications are available in the repository root:

- [JULES_TZ.md](./JULES_TZ.md) — Main prompt and branding guidelines.
- [TZ_DESIGN.md](./TZ_DESIGN.md) — Design system and theme specifications.
- [TZ_STACK.md](./TZ_STACK.md) — Technical stack and folder structure.
- [TZ_LEGAL.md](./TZ_LEGAL.md) — Legal requirements and route mappings.
- [TZ_MEDIA.md](./TZ_MEDIA.md) — Test media and licensing guidelines.

## ⚖️ Legal & Media

- **Branding**: "LUMINA" is an original brand. This application is not a clone and does not use assets from existing streaming services.
- **Media**: All movie titles, descriptions, and posters are fictional. Video samples are royalty-free assets.
- **Demo Mode**: The application operates in `isDemo: true` mode as per specifications.
