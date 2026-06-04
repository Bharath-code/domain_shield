
## 2025-02-18 - Dynamic ARIA labels for toggle buttons
**Learning:** Toggle buttons that display static or redundant information in `aria-label` or `.sr-only` inner text (e.g., both an `aria-label="Toggle menu"` and an inner text `<span class="sr-only">Open main menu</span>`) create conflicting or confusing accessible names for screen reader users. Additionally, when states change (e.g. menu is already open), a static label like "Open menu" does not reflect the correct action verb.
**Action:** For hamburger menus and close toggles, use a dynamic `aria-label={isOpen ? 'Close menu' : 'Open menu'}` and omit the inner `.sr-only` text to ensure clear, non-redundant, and accurate screen reader announcements reflecting the current component state.
