## 2026-06-01 - Adding Accessible Labels to Icon-Only Inputs
**Learning:** Placeholders are not a sufficient substitute for an accessible `<label>` in forms, especially when dealing with icon-only inputs or minimalist designs. Screen readers may not consistently read placeholders or may skip them entirely, leading to confusion.
**Action:** Add a visually hidden `<label>` (e.g. using Tailwind's `sr-only` class) and properly link it to the input field using `id` and `for` attributes, as demonstrated in the `EmailCaptureForm` component update.
