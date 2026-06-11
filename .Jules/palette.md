
## 2024-05-18 - Visually Hidden Form Labels & Focus Management
**Learning:** Placeholders alone are insufficient for screen reader accessibility; form inputs must have explicitly associated `<label>` elements. Furthermore, using `Math.random()` or generic CSS selectors for focus management in Svelte/Astro components with multiple instances causes hydration mismatches or incorrect focus jumping.
**Action:** Use visually hidden labels (`.sr-only`) with explicit `for` attributes when a visual label isn't part of the design. Use deterministic props (like `source`) to generate unique `id`s for linking labels and managing focus securely via `document.getElementById()`.
