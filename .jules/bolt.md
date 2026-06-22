## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-22 - [Optimization] MovieCard memoization for gallery filtering
**Learning:** In list-heavy pages like Movies and SeriesPage, applying filters triggers a full re-render of the parent component. Without memoization, every MovieCard in the list re-renders even if its content hasn't changed. In React StrictMode, this leads to double the render overhead.
**Action:** Use 'React.memo' on shared components like 'MovieCard' that are used in large lists and receive stable props. This ensures that only the items actually added or removed from the DOM during filtering incur a render cost.
