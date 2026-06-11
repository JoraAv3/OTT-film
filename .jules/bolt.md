## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-11 - [React] Home Page Inline Filtering Bottleneck
**Learning:** Inline array filtering within the render body of a complex page (like Home) creates new array references on every render. This completely bypasses `React.memo` on child components because the `items` prop never stays the same, leading to massive redundant re-renders of heavy components like `MovieCarousel` and `MovieCard`.
**Action:** Always wrap filtered or transformed data in `useMemo` when passing it to components that are (or should be) memoized. Use `displayName` on `React.memo` components to improve profiling visibility.
