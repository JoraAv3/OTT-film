# LUMINA — Premium Streaming Platform MVP

A high-performance, cinematic streaming platform frontend built with React 19, Vite, and Tailwind CSS 4.

## 🚀 Getting Started

### Prerequisites

- Node.js (v20+)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server with mock data enabled:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build

Create a production build:

```bash
npm run build
```

## 🛠 Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS 4, Lucide React (Icons)
- **State Management:** Zustand 5
- **Routing:** React Router 7
- **Media:** React Player (MP4 support)

## 📁 Architecture (FSD-lite)

The project follows a Feature-Sliced Design inspired structure:

- `src/app/`: Global providers, layout, and styles.
- `src/pages/`: Main application routes (Home, Movies, Series, Detail, etc.).
- `src/widgets/`: Independent UI components like Header, Footer, and HeroBanner.
- `src/features/`: User-facing features like CookieBanner.
- `src/entities/`: Domain entities and business logic (placeholder).
- `src/shared/`: Reusable UI atoms, hooks, and utility functions.
- `src/services/mock/`: Mock API implementation for demo mode.
- `src/data/mocks/`: Mock data (fictional movies, series, and plans).

## 📄 Legal & Compliance

This is a **DEMO PLATFORM**.
- All movie titles, descriptions, and metadata are fictional.
- Content is not commercially licensed.
- Mock payments and registration are for UI demonstration only.
- Privacy Policy and Terms of Service are templates for demonstration purposes.

## 🎞 Media Assets

- **Posters/Backdrops:** Dynamically generated via `picsum.photos` or stored in `public/media/`.
- **Videos:** Royalty-free sample MP4 stored in `public/media/videos/sample.mp4`.

---

*Built by Jules for the LUMINA project.*
