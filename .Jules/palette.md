## 2026-05-21 - Proper form labels for accessibility
**Learning:** Found that an input field in the EmailCaptureForm component was missing a proper associated `<label>` tag. While placeholders provide visual hints, screen readers and proper accessibility patterns demand a semantic `<label>` element tied to the input's `id`.
**Action:** Always ensure that every input element has an explicitly associated `<label>` or at minimum an `aria-label` for screen readers, rather than just relying on the `placeholder` attribute.
