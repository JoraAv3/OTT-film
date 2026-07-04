# LUMINA — Premium Streaming Platform

LUMINA is a world-class movie streaming platform MVP built with React 19, TypeScript, and Tailwind CSS 4.

## Features

- **Cinematic UX:** Netflix-inspired horizontal carousels with hover info, hero banners, and smooth transitions.
- **Full SPA:** 12+ routes including Home, Movies, Series, Content Detail, Search, My List, Profile, and Subscription.
- **Dark & Light Themes:** Premium theme system with persistent user preference.
- **Mock Service:** Fully functional in-browser API using `VITE_USE_MOCK=true`.
- **Responsive Design:** Mobile-first approach with a dedicated bottom navigation bar for smaller screens.
- **Legal Compliance:** Includes Privacy Policy, Terms of Service, and a Cookie Consent banner.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS 4, Lucide React (icons)
- **State Management:** Zustand 5
- **Routing:** React Router 7
- **Player:** React Player

## Documentation Index

| File | Description |
|------|-------------|
| [JULES_TZ.md](./JULES_TZ.md) | Main technical specification |
| [TZ_DESIGN.md](./TZ_DESIGN.md) | Design system and UI references |
| [TZ_STACK.md](./TZ_STACK.md) | Technology stack details |
| [TZ_LEGAL.md](./TZ_LEGAL.md) | Legal and compliance UI requirements |
| [TZ_MEDIA.md](./TZ_MEDIA.md) | Media content rules and test assets |

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root:

```env
VITE_USE_MOCK=true
VITE_APP_NAME=LUMINA
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
```

## Media Assets

This MVP uses royalty-free test assets.
- Fictional movie titles are used throughout.
- Posters are generated using `picsum.photos`.
- Sample video is stored in `public/media/videos/sample.mp4`.

---
*Demo platform. Content is not commercially licensed.*
