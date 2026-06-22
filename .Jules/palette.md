## 2026-06-22 - Deterministic IDs for Svelte Server/Client Rendering
**Learning:** When explicitly linking form labels or managing DOM focus in Svelte components with multiple instances, avoid using `Math.random()` for IDs as it causes server/client hydration mismatches. Instead, use deterministic props (like `source`) to generate IDs, and use `document.getElementById` rather than generic `data-` attributes to prevent focus jumping.
**Action:** Use prop-based ID generation (e.g., `id="{source}-email-input"`) for form labels and programmatic focus management in Svelte islands.
