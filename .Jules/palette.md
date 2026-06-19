## 2026-06-19 - Deterministic IDs for Focus and Accessibility

**Learning:** When components are instantiated multiple times (e.g., hero and mobile forms in `HeroSection.svelte`), using generic `document.querySelector` with custom data attributes (like `data-source`) or relying on `Math.random()` for IDs can cause unpredictable focus jumping or hydration mismatches. Inputs without explicit labels also degrade screen reader experience.

**Action:** Always use deterministic component props (like `source`) to generate explicit, predictable `id` attributes for inputs (e.g., `id="{source}-email"`). Use these same IDs to correctly associate visually hidden labels (`<label class="sr-only" for="{source}-email">`) and consistently manage focus using `document.getElementById`.
