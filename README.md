# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-performance, cinematic streaming platform frontend built with React 19, TypeScript, and Tailwind CSS 4. This MVP demonstrates a premium user experience with a focus on catalog discovery, subscription management, and cross-device responsiveness.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm 10+

### Installation
```bash
npm install
```

### Development
To run the application with mock data:
```bash
VITE_USE_MOCK=true npm run dev
```

### Production Build
```bash
npm run build
```

## 🏗️ Architecture

The project follows a modular Feature-Sliced Design (FSD) lite architecture:

- `src/app/`: Global providers, styles, and application layout.
- `src/pages/`: Page-level components and routing.
- `src/widgets/`: Independent UI blocks (Header, Footer, HeroBanner, MovieCarousel).
- `src/features/`: Complex interactive logic (CookieBanner, Auth).
- `src/shared/`: Reusable UI atoms, library utilities, and design tokens.
- `src/data/`: Mock datasets and static content.
- `src/services/`: Mock API implementation and future API integration stubs.
- `src/types/`: Centralized TypeScript definitions.

## 📺 Documentation Index

| File | Description |
|------|-------------|
| [JULES_TZ.md](./JULES_TZ.md) | Main project specification and requirements |
| [TZ_DESIGN.md](./TZ_DESIGN.md) | Design system, tokens, and UI/UX patterns |
| [TZ_STACK.md](./TZ_STACK.md) | Technical stack and future production roadmap |
| [TZ_LEGAL.md](./TZ_LEGAL.md) | Compliance, privacy, and legal UI requirements |
| [TZ_MEDIA.md](./TZ_MEDIA.md) | Media asset rules and test content guidelines |
| [AGENTS.md](./AGENTS.md) | Development rules and context for AI agents |

## 🛡️ Legal & Media

LUMINA is a **demonstration platform**.
- All movie titles, descriptions, and metadata are fictional.
- All media assets (posters, videos) are royalty-free or for demonstration purposes only.
- No real payments are processed; the subscription flow is a UI mockup.

---
© 2026 LUMINA CINEMATICS. ALL RIGHTS RESERVED.
