## 2026-06-03 - Adding Accessible Label to Svelte Input
**Learning:** When creating reusable Svelte components with inputs, relying on placeholders is insufficient for accessibility. Adding an explicit visually-hidden (sr-only) label linked via ID is necessary. Additionally, scoping the ID using a component prop (like 'source') prevents ID collision when the component is reused across the page.
**Action:** Always include explicitly linked labels (visually hidden if design requires) with dynamically unique IDs for inputs in reusable UI components.
