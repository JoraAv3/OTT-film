## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2025-05-24 - [React] React.memo and Inline Array Transformations
**Learning:** `React.memo` is ineffective if props are recalculated in every render of the parent. In `Home.tsx`, `movies.filter(...)` was being called inside the JSX for each `MovieCarousel`. Since `.filter()` returns a new array reference every time, the memoized components still re-rendered even when their data hadn't changed.
**Action:** Always wrap array transformations like `filter`, `sort`, or `map` in `useMemo` when passing the result to memoized children to ensure reference stability and prevent cascading re-renders.
