## 2025-05-15 - [Architecture] Carousel-per-card Anti-pattern
**Learning:** In the LUMINA codebase, the `MovieCarousel` component was being used to wrap individual `MovieCard` instances in main gallery pages (Movies/Series). This created a massive DOM overhead as each "carousel" instance included navigation buttons, scroll containers, and logic that were never used or visible, but still cost rendering and reconciliation time.
**Action:** Always prefer flat CSS Grid layouts for gallery views. Reserve `MovieCarousel` only for distinct horizontal sections where actual side-scrolling functionality is required (e.g., "Trending Now" rows).

## 2025-06-09 - [React] Hooks and Conditional Returns
**Learning:** In the LUMINA `Home.tsx` component, placing `useMemo` hooks *after* the `isLoading` conditional early return caused a "Rendered more hooks than during the previous render" error when the component transitioned from loading to loaded state.
**Action:** Always place `useMemo`, `useCallback`, and other hooks before any conditional early returns in React components to maintain a consistent hook order.
