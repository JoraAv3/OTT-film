# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-performance, cinematic streaming platform frontend built with React 19, TypeScript, and Tailwind CSS 4. This MVP demonstrates a full streaming SPA with original branding and world-class UX.

## 🚀 Features

- **Cinematic UX**: High-quality UI inspired by Netflix and Apple TV+.
- **Full Streaming SPA**: 12+ routes including Home, Movies, Series, Detail, Player, and more.
- **Dark & Light Themes**: Fully themed UI with persistence and system preference support.
- **Responsive Design**: Optimized for mobile, tablet, and desktop with a mobile-first approach.
- **Mock API**: Fully functional mock data layer with simulated delays (`VITE_USE_MOCK=true`).
- **Legal Compliance**: Includes Privacy Policy, Terms of Service, and Cookie Consent banner.

## 🛠️ Tech Stack

- **React 19**
- **Vite 6**
- **TypeScript**
- **Tailwind CSS 4**
- **React Router 7**
- **Zustand 5**
- **Lucide React** (Icons)
- **React Player** (Video)

## 📦 Project Structure

```
src/
  app/           # Routing and Theme providers
  pages/         # Page components (Home, Movies, Series, etc.)
  widgets/       # Complex UI components (Header, Hero, Carousel)
  features/      # Business logic features (CookieBanner)
  entities/      # Domain-specific components
  shared/        # Shared UI components and utilities
  data/mocks/    # Mock data (20+ movies, 10+ series)
  services/mock/ # Mock API service layer
  types/         # TypeScript definitions
  hooks/         # Custom React hooks (Zustand stores)
```

## 🚦 Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

```bash
# Clone the repository and install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

### Build

```bash
# Build the project for production
npm run build
```

## 📜 Documentation Index

- [JULES_TZ.md](./JULES_TZ.md) — Main Technical Specification
- [TZ_DESIGN.md](./TZ_DESIGN.md) — Design System & UI/UX
- [TZ_STACK.md](./TZ_STACK.md) — Technology Stack
- [TZ_LEGAL.md](./TZ_LEGAL.md) — Legal & Compliance
- [TZ_MEDIA.md](./TZ_MEDIA.md) — Media Content Rules

## ⚠️ Disclaimer

LUMINA is a demonstration platform. All movie titles and descriptions are fictional. Content is used for illustrative purposes only and is not commercially licensed.
