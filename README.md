# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-performance, cinematic streaming platform built with React 19, TypeScript, and Tailwind CSS 4. This MVP features a full streaming experience with original branding, dark/light themes, and a responsive design.

## Documentation

| File | Description |
|------|-------------|
| [JULES_TZ.md](./JULES_TZ.md) | Main spec + Jules prompt |
| [TZ_DESIGN.md](./TZ_DESIGN.md) | Design system, themes, UI references |
| [TZ_STACK.md](./TZ_STACK.md) | Frontend & backend stack |
| [TZ_LEGAL.md](./TZ_LEGAL.md) | Legal & compliance |
| [TZ_MEDIA.md](./TZ_MEDIA.md) | Test media (no licensed movies) |
| [AGENTS.md](./AGENTS.md) | Rules for Google Jules (auto-read) |

## Rules (Jules)

Jules reads **`AGENTS.md`** automatically from the repo root.  
In your task prompt: `Read AGENTS.md and all TZ_*.md files. Follow JULES_TZ.md.`

## Media (MVP)

Fictional titles and test assets only — see `TZ_MEDIA.md`.

## Features

- **Cinematic Home Page**: Hero banner with 7+ content rows including "Trending Now", "Continue Watching", and "Top 10".
- **Responsive Design**: Optimized for mobile, tablet, and desktop with a dedicated mobile bottom navigation.
- **Dark & Light Themes**: Persistent theme selection with a smooth transition.
- **Mock API**: Fully functional frontend with simulated API delays and mock data (20 movies, 10 series).
- **Legal Compliance**: Included Privacy Policy, Terms of Service, and a GDPR-ready Cookie Banner.
- **Video Player**: Custom-styled video player supporting local MP4 assets.

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand 5
- **Routing**: React Router 7
- **Icons**: Lucide React

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## Development

The project follows a Feature-Sliced Design (FSD) inspired architecture:
- `src/app/`: Router and global providers.
- `src/pages/`: Page components for each route.
- `src/widgets/`: Complex UI components (Header, Hero, Carousels).
- `src/features/`: Business logic (Cookie Banner, Auth).
- `src/shared/`: Reusable UI primitives and utilities.
- `src/data/mocks/`: Mock data for the MVP.
- `src/services/mock/`: Mock API services with simulated delays.

---
*LUMINA — Experience the next generation of premium streaming.*
