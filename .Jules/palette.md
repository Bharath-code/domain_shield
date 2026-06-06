
## 2024-05-18 - Accessibility: Skip-to-Content Link on Fixed Headers
**Learning:** For sites with sticky or fixed navigation bars, a visually hidden "Skip to main content" link at the very start of the DOM is critical for keyboard users.
**Action:** Always include a `skip-to-content` link that becomes visible on `focus` and points to an anchor with `tabindex="-1"` and `class="focus:outline-none"` to jump screen readers or keyboard navigation past the repetitive navigation structure without applying an unwanted visual focus ring. Ensure its z-index places it above fixed headers.
