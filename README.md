# LUMINA Streaming Platform

A premium, cinematic movie streaming platform MVP built with React 19, TypeScript, and Tailwind CSS 4.

## Features

- **Original Brand**: Cinematic identity (LUMINA) with a custom design system.
- **Full SPA**: 12+ routes including Home, Movies, Series, Detail, Watch, Profile, and more.
- **Dark & Light Themes**: Persistent theme switching with system preference support.
- **Mock API**: Fully functional demonstration mode using fictional content.
- **Cinematic UX**: High-quality hero banners, hover card previews, and smooth carousels.
- **Responsive Design**: Optimized for mobile (bottom navigation) and desktop.
- **Legal Compliance**: Privacy, Terms, and Cookie consent UI.

## Tech Stack

- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Routing**: React Router 7
- **State Management**: Zustand 5
- **Icons**: Lucide React
- **Video Player**: React Player

## Project Structure

Following the FSD-lite architecture:
- `src/app`: Application shell, providers, and layout.
- `src/pages`: Individual page components (Home, Search, Profile, etc.).
- `src/widgets`: Complex UI components (Header, Footer, HeroBanner, MovieCarousel).
- `src/features`: Business-logic specific features (CookieBanner, Auth).
- `src/entities`: Domain entities and core logic.
- `src/shared`: Reusable UI atoms, hooks, and utility functions.
- `src/data/mocks`: Mock data for movies, series, and users.
- `src/services/mock`: Simulation of API services.

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   The app uses a `.env` file for configuration. Ensure `VITE_USE_MOCK=true` is set.

3. **Development Server**:
   ```bash
   npm run dev
   ```

4. **Production Build**:
   ```bash
   npm run build
   ```

## Routes

- `/` - Home (Trending, New, Popular, etc.)
- `/movies` - Movie Catalog with filters
- `/series` - TV Series Catalog
- `/movie/:id` - Movie Detail Page
- `/series/:id` - Series Detail Page
- `/watch/:id` - Cinematic Video Player
- `/search` - Global Search
- `/favorites` - User's Saved List
- `/login` / `/register` - Authentication
- `/profile` - User Settings
- `/subscription` - Pricing Plans
- `/privacy` / `/terms` - Legal Pages

## License

Demo platform. Content is not commercially licensed. Fictional titles only.
