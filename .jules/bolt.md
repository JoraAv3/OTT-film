## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2026-06-23 - [React] Excessive Re-renders in Catalog
**Learning:** Catalog pages (Movies/Series) were using imperative state updates for filtering, causing double renders. Additionally, `MovieCard` lacked memoization, leading to O(N) re-renders of the entire grid on any filter change or theme toggle, even if the content didn't change.
**Action:** Use `useMemo` for derived filtered lists and wrap frequently reused list items like `MovieCard` in `React.memo` to ensure reference stability and minimize DOM churn.
