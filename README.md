# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-performance, cinematic streaming platform MVP built with React 19, Vite, and Tailwind CSS 4. This project serves as a demonstration of a premium streaming experience with a unique brand identity, avoiding direct mimicry of existing platforms.

## Features

- **Cinematic UI:** Premium typography and layout inspired by Apple TV+ and high-end streaming services.
- **Full SPA:** 16+ routes including Browse, Search, Watch, Profile, and Subscription management.
- **Dynamic Theming:** Seamless switching between Dark and Light modes with a system-aware toggle.
- **Performance Optimized:** Built with React 19 and Tailwind CSS 4 for blazing fast performance.
- **Mock Service Layer:** Complete mock API integration (use `VITE_USE_MOCK=true`) with realistic delays.
- **7-Row Home Experience:**
  - Trending Now
  - New Releases
  - Popular Movies
  - TV Series
  - Continue Watching (contextual)
  - Recommended for You
  - Top 10 (with specialized ranking UI)
- **Legal Compliance:** Integrated Cookie Banner, Privacy Policy, and Terms of Service.
- **Responsive Design:** Fully optimized for desktop, tablet, and mobile viewing.

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS 4
- **Routing:** React Router 7
- **State Management:** Zustand 5
- **Icons:** Lucide React
- **Animations:** Framer Motion & Tailwind transitions

## Project Structure

Following an FSD-lite (Feature-Sliced Design) approach:

- `src/app`: Application-wide providers, styles, and layout.
- `src/pages`: Full-page components (Home, Search, Watch, etc.).
- `src/widgets`: Complex UI components like Header, Footer, and Carousels.
- `src/features`: Business-logic specific components (ThemeToggle, CookieBanner).
- `src/shared`: Reusable UI atoms, utility functions, and hooks.
- `src/services`: Mock API logic and content fetching.
- `src/data`: Mock datasets (movies, series, plans).
- `src/types`: TypeScript interfaces and types.

## Setup & Development

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server with mock data
VITE_USE_MOCK=true npm run dev
```

### Build

```bash
# Production build
npm run build
```

## Documentation

- [JULES_TZ.md](./JULES_TZ.md) - Main specification
- [TZ_DESIGN.md](./TZ_DESIGN.md) - Design System
- [TZ_STACK.md](./TZ_STACK.md) - Architecture
- [TZ_LEGAL.md](./TZ_LEGAL.md) - Legal requirements
- [TZ_MEDIA.md](./TZ_MEDIA.md) - Media assets

## License

This is a demonstration project. All "movies" and "series" are fictional. Test assets are royalty-free or generated for demo purposes.
