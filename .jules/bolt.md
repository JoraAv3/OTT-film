## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-07-02 - [Memoization] MovieCard Redundant Renders
**Learning:** In the LUMINA SearchPage, every keystroke in the search input triggered a full re-render of all visible MovieCard components, even when the search results were stable due to debouncing or redundant input. Memoizing the MovieCard component with React.memo prevents these cascading re-renders.
**Action:** Use React.memo for atomic components rendered in large lists or frequently updating parents (like search results or carousels) to ensure referential stability and performance.
