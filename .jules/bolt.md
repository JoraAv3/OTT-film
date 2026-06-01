# Bolt's Journal - Critical Learnings

## 2026-06-01 - Identifying High-Frequency Component Bottlenecks in FSD/Streaming UI
**Learning:** In a streaming platform architecture with many carousels (e.g., 7+ on the Home page), a single un-memoized component like `MovieCard` can lead to hundreds of redundant re-renders whenever the page state (like scroll position or user data) updates. Even if the component itself is relatively simple, the cumulative reconciliation cost across 50+ instances is significant.
**Action:** Prioritize memoizing the most frequently repeated "leaf" components in grid/carousel layouts early in the optimization process.
