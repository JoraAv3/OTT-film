## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-16 - [React] Home Page Re-render Cascades
**Learning:** The Home page in LUMINA performs multiple array filtrations (for genres, new releases, etc.) directly in the render body. When combined with un-memoized `MovieCarousel` and `MovieCard` components, any state update in the parent (e.g., theme toggle, profile update) triggered a full re-render of over 150 components.
**Action:** Always wrap list-item components (`MovieCard`) and their containers (`MovieCarousel`) in `React.memo`. Ensure that data transformations passed as props to these components are wrapped in `useMemo` to maintain reference stability.
