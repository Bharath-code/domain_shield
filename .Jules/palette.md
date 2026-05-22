## 2026-05-22 - Keyboard Focus and ARIA Labels
**Learning:** Interaction modalities like keyboard navigation deserve the same visual polish as mouse hover (e.g., triggering underline animations on focus). Also, screen reader users rely on explicit labels for form inputs, even when visual placeholders are present.
**Action:** Always include `sr-only` labels for inputs, and pair hover animations (`group-hover`) with focus animations (`group-focus-visible`).
