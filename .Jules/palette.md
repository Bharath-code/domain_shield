## 2026-06-26 - Adding explicit labels to Email Capture Forms
**Learning:** Svelte inputs often lack explicit screen-reader labels when initially built with placeholders. Additionally, relying on generic `data-source` queries for focus management can be fragile if components are rendered multiple times.
**Action:** Always add a screen-reader-only (`.sr-only`) label paired with a deterministic `id` (using props like `source`) for better a11y and more robust DOM element targeting.
