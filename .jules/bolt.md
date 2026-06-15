## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-15 - [React] Home Page Re-render Cascades
**Learning:** In the Home page layout containing multiple `MovieCarousel` rows, array filtering operations (e.g., `.filter()`) performed directly within the component body generated fresh references on every render. This forced every `MovieCarousel` and its constituent `MovieCard` children to re-render, even when the underlying data hadn't changed.
**Action:** Use `useMemo` for any state-derived data transformations (filtering, sorting) that are passed as props to child components. Combine this with `React.memo` on shared UI components like `MovieCard` to ensure reference stability translates into skipped renders.
