## 2026-05-26 - Explicit Form Labels vs Placeholders
**Learning:** Relying solely on placeholders for form inputs (like in `EmailCaptureForm`) creates an accessibility barrier, as the text disappears when typing and is not announced by all screen readers as a valid label.
**Action:** Always include an explicit `<label>` element linked via `for` and `id` attributes instead of relying on placeholders as the only descriptor.
