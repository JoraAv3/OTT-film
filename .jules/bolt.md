## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-20 - [Performance] Reference Stability and Memoization
**Learning:** Even with `React.memo` on child components like `MovieCarousel` and `MovieCard`, they will still re-render if their props (like `items` arrays) are recreated on every parent render. Inline filtering (e.g., `movies.filter(...)`) in the render body creates a new array reference every time.
**Action:** Always use `useMemo` for filtered or transformed data passed to memoized children. Wrap core UI components in `React.memo` and provide a `displayName` to maximize the benefit of stable prop references.
