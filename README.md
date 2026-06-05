# LUMINA - Premium Streaming Platform

LUMINA is a high-performance, premium movie streaming platform built with modern web technologies. This project is a full-featured SPA MVP demonstrating cinematic UI/UX, robust architecture, and seamless performance.

## 🚀 Tech Stack

- **Framework:** React 19 + Vite 6
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand 5
- **Routing:** React Router 7
- **Icons:** Lucide React
- **Media:** React Player

## 📂 Architecture

The project follows a **Feature-Sliced Design (FSD)** inspired architecture:

- `src/app`: Global providers, styles, and layout.
- `src/pages`: Top-level route components.
- `src/widgets`: Complex UI components (e.g., HeroBanner, Carousels).
- `src/features`: Interactive user actions (e.g., ThemeToggle, Search).
- `src/entities`: Business entities (Movie/Series logic and types).
- `src/shared`: Reusable UI components, hooks, and utilities.
- `src/services`: Mock API and data services.
- `src/data`: Mock datasets and constants.

## 🛠️ Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Production Build

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## ✨ Key Features

- **12+ Routes:** Including Home, Browse, Search, Watch, Profile, and Subscription.
- **Dynamic Home Page:** 7 content rows including Trending, New Releases, and personalized recommendations.
- **LUMINA Branding:** Original cinematic identity (not a clone).
- **Theme Support:** Native Dark and Light modes with `ThemeToggle`.
- **Mock Service:** Seamless data fetching with simulated network delay.
- **Responsive Design:** Optimized for Desktop, Tablet, and Mobile.
- **Legal Compliance:** Privacy Policy, Terms of Service, and Cookie Banner included.

## 📝 Demo Mode

This application runs in **Demo Mode** by default (`VITE_USE_MOCK=true`). All content, including movie titles and descriptions, is fictional. Media assets are royalty-free or placeholders.

---
© 2026 LUMINA CINEMATICS. ALL RIGHTS RESERVED.
