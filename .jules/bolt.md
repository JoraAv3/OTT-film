## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2025-05-24 - [React Performance] Inline Filtering Defeats Memoization
**Learning:** Passing inline-filtered arrays (e.g., `movies.filter(...)`) as props to components wrapped in `React.memo` defeats the optimization. A new array reference is created on every parent render, forcing the memoized child to re-render even if the underlying data hasn't changed. In high-frequency components like `MovieCarousel` on the Home page, this can lead to dozens of unnecessary re-renders.
**Action:** Always wrap data transformations like `.filter()` or `.sort()` in `useMemo` when the result is passed as a prop to a memoized component.
