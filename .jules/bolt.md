## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-13 - [React] Rendering Overhead in Content-Rich Pages
**Learning:** In pages with many horizontal scrolling rows (like Home), inline array transformations (filter/sort) create fresh references on every render. This forces even memoized child components to re-render, negating the benefits of `React.memo`.
**Action:** Use `useMemo` to stabilize list references passed to `React.memo` components. Combined with `displayName` on memoized components, this makes profiling easier and significantly reduces reconciliation cost in the virtual DOM.
