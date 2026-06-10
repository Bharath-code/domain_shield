## 2024-05-14 - Add Form Label for Screen Readers
**Learning:** In Astro/Svelte applications, generating unique IDs using `Math.random()` during component initialization can cause hydration mismatches between server and client rendering.
**Action:** Use deterministic props (like `source`) or wrap inputs in labels to ensure accessible form linking without relying on randomized IDs.
