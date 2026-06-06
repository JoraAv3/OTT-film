## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2025-05-16 - [React Performance] Inline Prop Filtering Anti-pattern
**Learning:** Passing the result of an inline array transformation (e.g., `.filter()` or `.map()`) as a prop to a child component causes that child to re-render on every parent render, even if the source data hasn't changed. This is because these methods return a new array reference every time. Even if the child is wrapped in `React.memo`, the reference check (`prevProps.list === nextProps.list`) will fail.
**Action:** Always memoize derived data with `useMemo` before passing it to components wrapped in `React.memo`. This ensures reference stability and prevents redundant reconciliation for expensive UI elements like carousels.
