# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-performance, cinematic streaming platform built with React 19, Vite, and Tailwind CSS 4. This project implements a full frontend MVP with a focus on premium UX, original branding, and robust architecture.

## 🚀 Key Features

- **Full Streaming SPA**: 12+ functional routes including Home, Browse, Search, Content Details, Watch, and Profiles.
- **Cinematic UI**: Original LUMINA branding with a focus on high-impact visuals and smooth interactions.
- **Dynamic Content Rows**: 7 specialized rows on the Home page (Trending, New Releases, Popular, TV Series, Continue Watching, Recommended, and Top 10).
- **Specialized Top 10**: Custom numbering UI for the top 10 trending items.
- **Theme Support**: Integrated Dark and Light modes with a persistent ThemeToggle.
- **Legal Compliance**: Built-in Cookie Consent banner and fully populated Privacy Policy and Terms of Service pages.
- **Mock Service Layer**: Fully functional mock API (`content.service.ts`) using fictional metadata and royalty-free media.
- **Performance Optimized**: Optimized LCP with `fetchPriority="high"` on hero assets and memoized components to prevent redundant re-renders.

## 🛠 Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 4
- **Routing**: React Router 7
- **State Management**: Zustand 5
- **Icons**: Lucide React
- **Architecture**: FSD-lite (Feature-Sliced Design)

## 📁 Project Structure

```text
src/
├── app/          # Layout, Providers, Global styles
├── pages/        # Route components (Home, Detail, Legal, etc.)
├── widgets/      # Large UI components (Header, Footer, HeroBanner, Carousel)
├── features/     # Business logic units (ThemeToggle, CookieBanner)
├── entities/     # Domain models and basic components (MovieCard)
├── shared/       # Reusable UI atoms, hooks, and utilities
├── services/     # Mock API and data fetching logic
├── data/         # Mock datasets and static constants
├── types/        # TypeScript interfaces
└── hooks/        # Global custom hooks
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (Latest LTS recommended)
- npm or pnpm

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Environment Configuration
The project uses a `.env` file for configuration. Default values for the MVP:
```env
VITE_APP_NAME=LUMINA
VITE_USE_MOCK=true
```

### Development
Start the development server:
```bash
npm run dev
```

### Build
Generate a production-ready build:
```bash
npm run build
```

## 📜 Documentation Index

| File | Description |
|------|-------------|
| [JULES_TZ.md](./JULES_TZ.md) | Original Project Specification |
| [TZ_DESIGN.md](./TZ_DESIGN.md) | Design System & Branding Guidelines |
| [TZ_STACK.md](./TZ_STACK.md) | Architecture & Technology Decisions |
| [TZ_LEGAL.md](./TZ_LEGAL.md) | Compliance & Content Requirements |
| [TZ_MEDIA.md](./TZ_MEDIA.md) | Media Asset Guidelines |

## ⚖️ License & Credits

- **Branding**: LUMINA (Original Fictional Brand)
- **Media**: Royalty-free sample MP4 and placeholder posters (Picsum).
- **Icons**: [Lucide](https://lucide.dev/)
