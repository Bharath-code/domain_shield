## 2024-05-18 - Fix Svelte focus hydration
**Learning:** Using generic DOM queries like `document.querySelector` based on props (like `source`) can lead to hydration mismatches and focus jumping to the wrong element if multiple instances of a Svelte component are mounted.
**Action:** Use component-scoped bindings (`bind:this={element}`) to ensure reliable, unique references to DOM nodes within Svelte components.
