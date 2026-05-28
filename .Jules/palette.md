## 2024-05-28 - Missing Form Labels
**Learning:** Found a pattern where visually clear inputs (like email captures with placeholders) lack explicit screen-reader labels.
**Action:** Always add an explicitly associated `<label>` element. Use `sr-only` class to hide it visually when the design doesn't call for a visible label, maintaining accessibility without breaking the layout.
