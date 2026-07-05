## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2025-05-16 - [Rendering] Search-Input Re-render Bottleneck
**Learning:** Typing in the search input triggered a full re-render of the entire results grid on every keystroke. Because `MovieCard` was not memoized, this caused dozens of unnecessary component reconciliations per character typed, even with a debounced search term (due to the parent state update).
**Action:** Always memoize high-frequency list items like `MovieCard` when they are used in interactive views (Search, Filters) to ensure 60fps responsiveness during user input.
