## YYYY-MM-DD - [Initial Palette Setup]\n**Learning:** Just starting out.\n**Action:** None yet.

## 2023-10-27 - [Accessible Labels for Multi-Instance Components]
**Learning:** For components that may appear multiple times on the same page (like EmailCaptureForm in Hero and potentially the footer), standard `id` and `for` attributes on form inputs can cause ID collisions, breaking accessibility.
**Action:** Implicitly wrap the `<input>` element inside a `<label>` element. If a visual label is not needed, include a `<span class="sr-only">Label Text</span>` inside the `<label>` to ensure screen readers announce the input correctly without breaking the layout or causing ID collisions.
