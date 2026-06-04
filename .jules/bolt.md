## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2025-05-22 - [React] Reference Stability in High-Frequency Components
**Learning:** Passing inline-filtered arrays as props to components wrapped in `React.memo` (like `MovieCarousel` or `MovieCard`) negates the benefits of memoization because the array reference changes on every parent render. In pages with many carousels (e.g., Home page), this leads to a cascading re-render of dozens of child elements.
**Action:** Always use `useMemo` to stabilize the references of transformed data (filtering, sorting, mapping) before passing them to memoized child components. This is especially critical for list-rendering widgets.
