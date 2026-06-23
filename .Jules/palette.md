## 2024-06-23 - Screen Reader Labels for Inputs in Reusable Svelte Components
**Learning:** Inputs without visually accessible labels must have explicitly linked `sr-only` labels. When components are reused multiple times on the same page, hardcoded IDs will clash, and `Math.random()` generates hydration mismatches.
**Action:** Use a uniquely identifiable prop (e.g., `source="hero"`) to construct deterministic `id` and `for` attributes to explicitly link `label` and `input` without hydration issues.
