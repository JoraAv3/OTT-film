## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2025-05-24 - [Optimization] MovieCard Memoization
**Learning:** In applications with multiple content rows and carousels (like LUMINA's Home page), high-frequency components like `MovieCard` (20-50+ instances) can trigger massive redundant re-renders when parent state changes (e.g., during scroll-linked animations or data fetching).
**Action:** Always wrap high-frequency presentational components like `MovieCard` in `React.memo` to ensure reference stability and skip unnecessary reconciliation when props haven't changed.
