# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-end streaming platform frontend built with React 19, TypeScript, and Tailwind CSS 4. It features a cinematic user experience, dark/light themes, and a full-featured multi-page SPA architecture.

## 🚀 Getting Started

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
# VITE_USE_MOCK=true is enabled by default in mock services for MVP
npm run dev
```

### Build
Generate a production-ready build:
```bash
npm run build
```

## 📂 Project Structure

```
src/
  app/           # Routing, global providers, and core layout
  pages/         # Full page components (Home, Movies, Series, etc.)
  widgets/       # Complex UI sections (HeroBanner, MovieCarousel)
  features/      # Business logic features (Auth, Player, CookieBanner)
  entities/      # Domain-specific components
  shared/        # Reusable UI components and utilities
  data/          # Mock data and constants
  services/      # API and Mock services
  types/         # TypeScript definitions
  hooks/         # Custom React hooks and Zustand stores
public/
  media/         # Test posters, backdrops, and video assets
```

## 🎥 Documentation Index

| File | Content |
|------|---------|
| [JULES_TZ.md](./JULES_TZ.md) | Main technical specification |
| [TZ_DESIGN.md](./TZ_DESIGN.md) | Design system and UI/UX references |
| [TZ_STACK.md](./TZ_STACK.md) | Frontend and backend technology stack |
| [TZ_LEGAL.md](./TZ_LEGAL.md) | Legal and compliance requirements |
| [TZ_MEDIA.md](./TZ_MEDIA.md) | Media content rules and test assets |
| [AGENTS.md](./AGENTS.md) | Instructions for AI development agents |

## ⚖️ Legal Disclaimer
LUMINA is a **demo platform**. All content displayed is for demonstration purposes only. Movie titles, descriptions, and media assets are fictional or royalty-free. No commercial content is licensed for this platform.

---
© 2026 LUMINA CINEMATICS. ALL RIGHTS RESERVED.
