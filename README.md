# LUMINA — Premium Streaming Platform MVP

LUMINA is a high-fidelity streaming platform frontend MVP built with React 19, Vite, and Tailwind CSS 4. It features a cinematic user experience, dark/light themes, and a fully functional mock API.

## 🚀 Features

- **Multi-page SPA:** 16+ routes including Home, Catalog, Detail, Player, and Auth.
- **Cinematic UX:** Hero banners, horizontal carousels, hover previews, and Top 10 rankings.
- **Theme System:** Persistent Dark and Light modes with system preference support.
- **Mock Data:** Comprehensive mock service simulating API delays with 30+ titles.
- **Responsive Design:** Optimized for mobile, tablet, and desktop with a mobile bottom nav.
- **Legal Compliance:** Integrated Privacy, Terms, and Cookie consent UI.

## 🛠️ Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 6
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Routing:** React Router 7
- **State Management:** Zustand 5
- **Icons:** Lucide React

## 📦 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (automatically scaffolded by Jules):
   ```env
   VITE_APP_NAME=LUMINA
   VITE_USE_MOCK=true
   ```

### Development

Run the development server:
```bash
npm run dev
```

### Build

Build the project for production:
```bash
npm run build
```

## 📂 Project Structure

- `src/app`: Providers and Layout
- `src/pages`: Page components (Home, Movies, Series, etc.)
- `src/widgets`: Major UI blocks (Header, Footer, HeroBanner, Carousel)
- `src/features`: Business logic components (Auth, CookieBanner)
- `src/shared`: Reusable UI atoms and utilities
- `src/data`: Mock data and types
- `src/services`: Mock API services

## 📜 Documentation Index

- [JULES_TZ.md](./JULES_TZ.md) — Project Specifications
- [TZ_DESIGN.md](./TZ_DESIGN.md) — Design System & UI/UX
- [TZ_STACK.md](./TZ_STACK.md) — Technical Stack
- [TZ_LEGAL.md](./TZ_LEGAL.md) — Legal & Compliance
- [TZ_MEDIA.md](./TZ_MEDIA.md) — Media Content Rules

---
*Developed as a demonstration platform. Content is fictional and not commercially licensed.*
