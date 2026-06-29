## 2024-06-29 - [Fix Focus and Accessibility in EmailCaptureForm]
**Learning:** Svelte `bind:this` prevents focus jumping on components with multiple instances compared to `document.querySelector`, and `sr-only` is preferred for accessibility without explicit `<label for>`/`<input id>`.
**Action:** Always prefer `bind:this` over DOM queries and ensure accessible input labels with either `for/id` pair or implicit `<label>` wrapping.
