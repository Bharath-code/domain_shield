## 2024-06-28 - Explicit component scoping for generic Svelte focus management
**Learning:** In Svelte components used multiple times on the same page, relying on generic `document.querySelector` (like `document.querySelector('input[data-source="${source}"]')`) for focus management can fail, leading to unintended focus jumping to hidden instances.
**Action:** Use Svelte's native component-scoped bindings (e.g. `bind:this={inputElement}` and `inputElement.focus()`) rather than document-wide DOM queries to safely manage focus.
