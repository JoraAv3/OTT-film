## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-07 - [React] Reference Stability and Cascading Re-renders
**Learning:** Inline array transformations (like `.filter()` or spreading) in a parent component create new references on every render. When these references are passed as props to child components (like carousels), they trigger a full re-render of the child tree, even if the underlying data hasn't changed. This is particularly expensive when multiple carousels are rendered on the same page.
**Action:** Always wrap data transformations in `useMemo` when the result is passed to memoized child components (`React.memo`). This ensures reference stability and allows React to skip expensive re-renders.
