# LUMINA Streaming Platform MVP

A premium, modern movie streaming platform built from scratch with React 19, TypeScript, and Tailwind CSS 4.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- npm or pnpm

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

## 🏗 Architecture

The project follows a modular architecture as specified in `TZ_STACK.md`:

- `src/app/`: Central providers and layout.
- `src/pages/`: Full-page route components.
- `src/widgets/`: Larger UI modules like Header, Footer, and Carousels.
- `src/features/`: Complex UI logic like CookieBanner and Auth.
- `src/shared/`: Primitive UI components and utility libraries.
- `src/data/`: Mock data and static assets.
- `src/services/`: Mock API services with simulated delay.
- `src/types/`: Centralized TypeScript definitions.

## 🎭 Content & Media

- **Original Brand:** LUMINA (not a Netflix clone).
- **Test Content:** All movie and series titles are fictional.
- **Media Assets:** Uses Picsum for posters and royalty-free MP4 for demo playback.
- **isDemo:** All content is marked with `isDemo: true`.

## 🎨 Design

- **Dark & Light Themes:** Fully supported with a `ThemeToggle`.
- **Netflix-Style UX:** 7 content rows on Home, hover card effects, and cinematic banners.
- **Typography:** Apple TV+ inspired spacing and typography.

## ⚖️ Legal & Compliance

- `/privacy`: Privacy Policy.
- `/terms`: Terms of Service.
- **Cookie Banner:** Integrated and functional.
- **Age Ratings:** Displayed on all content cards.

## 🛠 Tech Stack

- **React 19**
- **TypeScript 5**
- **Vite 6**
- **Tailwind CSS 4**
- **React Router 7**
- **Zustand 5**
- **Lucide React** (Icons)
- **React Player** (Demo playback)

---

*Demo platform. Content is not commercially licensed.*
