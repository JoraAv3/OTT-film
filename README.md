# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-performance, subscription-based movie streaming platform built with modern web technologies. This project is a full frontend MVP focusing on cinematic UX, performance, and legal compliance.

## 🚀 Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4
- **Routing:** React Router 7
- **State Management:** Zustand 5
- **Icons:** Lucide React
- **Media:** React Player
- **Styling:** Tailwind CSS 4 (Theme variables, Dark/Light modes)

## 📁 Architecture

The project follows a Feature-Sliced Design (FSD) inspired architecture:
- `src/app/`: Global providers, styles, and layout.
- `src/pages/`: Application routes.
- `src/widgets/`: Independent UI blocks (Header, Footer, HeroBanner, etc.).
- `src/features/`: Business logic components (Auth, CookieBanner, etc.).
- `src/entities/`: Domain entities (Content, User, etc.).
- `src/shared/`: Reusable UI components and utilities.
- `src/services/`: Mock and future API services.
- `src/data/`: Static mock data.
- `src/types/`: TypeScript definitions.

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## 📋 Features implemented

- [x] **Cinematic Home Page:** Hero banner + 7 content rows (Trending, New, Popular, Series, Continue Watching, Recommended, Top 10).
- [x] **Multi-theme support:** Dark (default) and Light themes with persistent storage.
- [x] **Full Catalog:** Filterable Movies and TV Series pages.
- [x] **Global Search:** Fast debounced search by title, genre, or cast.
- [x] **Responsive Design:** Optimized for Mobile, Tablet, and Desktop with mobile bottom navigation.
- [x] **Legal Compliance:** /privacy, /terms routes, and a GDPR-compliant Cookie Banner.
- [x] **Mock API:** Fully functional asynchronous mock services with `VITE_USE_MOCK=true`.

## ⚖️ Legal & Media

- All titles and descriptions are fictional.
- Content is marked with `isDemo: true`.
- Media assets are royalty-free or placeholders (picsum.photos).
- Demo disclaimer is present in the footer and privacy policy.

---
*Created as part of the Google Jules software engineering mission.*
