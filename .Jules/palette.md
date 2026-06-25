## 2026-06-25 - Adding Accessible Form Labels
**Learning:** The EmailCaptureForm input lacked an explicitly associated label, relying entirely on the visual placeholder. While visually clean, this causes issues for screen readers. Using Tailwind's `.sr-only` class combined with a deterministic `id` (based on the `source` prop to prevent hydration mismatches) solves this without altering the design.
**Action:** Always verify form inputs have explicit `<label>` associations (`id` + `for`). If a visual label breaks the design, hide it with `.sr-only` rather than omitting it entirely.
