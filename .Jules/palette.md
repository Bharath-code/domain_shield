## 2026-06-05 - Adding Accessible Skip Links
**Learning:** Implementing skip links significantly improves keyboard and screen-reader accessibility, allowing users to bypass repetitive navigation elements to quickly reach the main content. The main target must be focusable using `tabindex="-1"` to accept focus without receiving standard keyboard tab stops.
**Action:** Always include a visually hidden but focusable skip link at the top of the body for landing pages with extensive navigation, and ensure the target `main` or `div` element has `tabindex="-1"`.
