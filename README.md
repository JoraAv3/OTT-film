# LUMINA - Premium Streaming Platform

LUMINA is a high-end, cinematic movie streaming platform built with modern web technologies. This project is a full Single Page Application (SPA) designed to provide a premium viewing experience with a focus on performance and visual elegance.

## 🚀 Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand 5
- **Routing:** React Router 7
- **Icons:** Lucide React
- **Architecture:** Feature-Sliced Design (FSD) Lite

## ✨ Key Features

- **Cinematic UI:** Original branding with high-quality layouts, transitions, and hover effects.
- **Responsive Design:** Optimized for desktop, tablet, and mobile viewing.
- **Dynamic Theming:** Smooth toggle between Dark and Light modes.
- **Rich Metadata:** Detailed movie and series information including cast, ratings, and episode lists.
- **Interactive Experience:** Hover previews, "Top 10" ranking system, and watch progress tracking.
- **Legal Compliance:** Integrated cookie consent banner and legal disclosure pages.

## 🛠️ Project Structure

The project follows a modified Feature-Sliced Design (FSD) structure for scalability and maintainability:

```text
src/
├── app/          # Global providers, styles, and layout
├── pages/        # Full pages (Home, Movies, Series, Detail, Watch, etc.)
├── widgets/      # Large reusable components (Header, Footer, Carousels)
├── features/     # Business logic units (CookieBanner, ThemeToggle)
├── entities/     # Domain-specific components (MovieCard, CastMember)
├── shared/       # Reusable UI atoms, hooks, and utilities
├── services/     # API/Mock data handling logic
├── data/         # Mock data definitions
├── types/        # TypeScript interfaces and types
└── hooks/        # Global custom hooks
```

## 🏁 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## 📝 Mock Mode

By default, the application runs in **Mock Mode** (`VITE_USE_MOCK=true`), using fictional content and royalty-free media assets to demonstrate functionality without requiring a backend.

---
*LUMINA is a demo platform. All movie titles, descriptions, and media are fictional or used for illustrative purposes.*
