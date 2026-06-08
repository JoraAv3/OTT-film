# LUMINA — Premium Streaming Platform MVP

A Netflix-quality streaming frontend with original branding. Built from scratch using React 19, TypeScript, and Tailwind CSS 4.

## 🚀 Features

- **Original Brand:** Custom identity (LUMINA) with purple accents.
- **Full Streaming Experience:** 12+ routes including Home, Movies, Series, Detail, Watch, and more.
- **Dark & Light Themes:** Intelligent theme system with `ThemeToggle`.
- **Cinematic Home Page:** Hero banner + 7 content rows (Trending, Top 10, Continue Watching, etc.).
- **Mock Services:** Fully functional local state with simulated API delays (`VITE_USE_MOCK=true`).
- **Responsive Design:** Optimized for mobile (with bottom nav), tablet, and desktop.
- **Legal Compliance:** Includes Cookie Banner, Privacy Policy, and Terms of Service.

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand 5
- **Routing:** React Router 7
- **Icons:** Lucide React
- **Player:** React Player (local MP4 support)

## 📁 Project Structure

```text
src/
  app/           # Router, Theme Provider, Global Layout
  pages/         # Route-level components (Home, Search, Watch, etc.)
  widgets/       # Complex reusable units (Header, HeroBanner, MovieCarousel)
  features/      # Business logic (Auth, CookieBanner)
  entities/      # Domain-specific components (MovieCard)
  shared/        # Low-level UI components and utilities
  data/mocks/    # Mock data sets (20 movies, 10 series)
  services/mock/ # Mock API service implementation
  types/         # Global TypeScript definitions
```

## 📦 Setup & Development

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Local Development Server:**
   ```bash
   npm run dev
   ```

3. **Build for Production:**
   ```bash
   npm run build
   ```

## 📖 Documentation Index

- [JULES_TZ.md](./JULES_TZ.md) - Main project specification
- [TZ_DESIGN.md](./TZ_DESIGN.md) - Design system & UI/UX rules
- [TZ_STACK.md](./TZ_STACK.md) - Technical stack details
- [TZ_LEGAL.md](./TZ_LEGAL.md) - Legal & compliance requirements
- [TZ_MEDIA.md](./TZ_MEDIA.md) - Media asset guidelines

---

*Demo platform. Content is not commercially licensed. Fictional titles only.*
