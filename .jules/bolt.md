## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-27 - [React] Prop Stability and Memoization
**Learning:** In LUMINA, passing results of inline array methods (like `.filter()`) directly to child components (e.g., `MovieCarousel`) caused unnecessary re-renders on every parent render cycle, even with `React.memo`, because a new array reference was created each time.
**Action:** Always memoize derived array transformations with `useMemo` before passing them as props to memoized child components to ensure referential stability and maximize performance gains from memoization.
