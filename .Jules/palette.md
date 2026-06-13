
## 2024-05-18 - Component Instance A11y and Focus Management
**Learning:** Reusable form components containing visually hidden explicit labels (`<label for="...">`) or attributes like `aria-describedby` will cause duplicate DOM IDs and inaccessible focus management when instantiated multiple times (e.g. for responsive desktop/mobile layouts simultaneously).
**Action:** Always provide a deterministic `id` prop (defaulting to a generic source if needed) for reusable form components to ensure unique label-to-input association and error message links, and rely on `document.getElementById` rather than dataset queries to safely manage focus.
