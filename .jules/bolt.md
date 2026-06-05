## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-05 - [React] Content Filtering Re-render Cascade
**Learning:** Inline `.filter()` or `.slice()` calls in the render body of a page with many complex children (like 7+ carousels) causes a re-render cascade because new array references break prop stability. Even with `React.memo`, children will re-render if the array reference is new.
**Action:** Always use `useMemo` for any array transformations passed to child components, especially in high-frequency views like the Home page.
