## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-29 - [React] Home Page Re-render Optimization
**Learning:** High-density content pages like the LUMINA Home page suffer from cascading re-renders when parent state changes (e.g., theme toggle or tab switching). Even if the content data is the same, inline array filtering (e.g., `items={movies.filter(...)}`) creates new array references on every render, which bypasses `React.memo` on child components like `MovieCarousel`.
**Action:** Always memoize derived data/filtered lists with `useMemo` before passing them as props to memoized components to maintain referential stability and prevent redundant VDOM reconciliations.
