## 2026-06-07 - Explicit Form Labels
**Learning:** Inputs that rely solely on `placeholder` attributes are inaccessible to many screen readers.
**Action:** Always add an explicitly associated `<label>` element. If visual design doesn't accommodate a label, use the `.sr-only` class to visually hide it while keeping it accessible to screen readers. Ensure explicit linkage using `for` and `id` attributes.
