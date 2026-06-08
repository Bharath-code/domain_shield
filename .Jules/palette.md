## 2024-05-18 - Svelte Class Names in Playwright
**Learning:** When verifying Svelte component class names with Playwright, automatically appended scoped class hashes (like s-XseUW1lUTS3e) cause simple string assertions (like `.to_have_class('sr-only')`) to fail.
**Action:** Use regex matching in Playwright (e.g., `expect(locator).to_have_class(re.compile(r"sr-only"))`) to reliably check for specific classes in Svelte components.
