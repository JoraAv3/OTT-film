## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-10 - [Memoization] Home Page Content Rendering
**Learning:** The LUMINA Home page renders over 160 `MovieCard` components across 7+ carousels. Without `React.memo` and `useMemo` for filtered content arrays, every parent state change (like a theme toggle) triggered a full re-render of every card and carousel, leading to significant interaction lag (284+ render calls detected).
**Action:** Always memoize `MovieCard` and `MovieCarousel` using `React.memo` with a `displayName`. Ensure all arrays passed as props to these components are memoized with `useMemo` in the parent to maintain reference stability.
