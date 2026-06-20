## 2026-06-20 - Explicit Form Labeling
**Learning:** Svelte form inputs using purely placeholders are inaccessible. When adding explicit `sr-only` labels to reusable components like `EmailCaptureForm`, generic IDs cause collisions when multiple instances render simultaneously (e.g., desktop/mobile views).
**Action:** Use a deterministic, instance-specific prop (like `source`) to construct unique IDs (e.g., `id="{source}-email-input"`) to ensure proper `for`/`id` association and robust `document.getElementById` focus management.
