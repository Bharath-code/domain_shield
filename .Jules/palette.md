## 2026-07-01 - Avoid Global DOM Queries for Focus in Svelte Components

**Learning:** When using components like `EmailCaptureForm` that might be rendered multiple times simultaneously (e.g., one for desktop and one for mobile depending on responsive CSS rules), using global DOM queries like `document.querySelector` to manage focus is unreliable. It causes focus to jump to the first matched instance in the DOM (often hidden) rather than the component the user interacted with.

**Action:** Always use Svelte's `bind:this` component-scoped references for DOM interactions like focus management. Additionally, forms should always use explicit or implicit `<label>` elements; wrap inputs in a `<label>` and use Tailwind's `sr-only` class to provide a screen reader label when a visible label isn't part of the design, instead of relying purely on placeholders.
