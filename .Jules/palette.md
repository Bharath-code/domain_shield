## 2026-06-02 - Add explicit label to form inputs
**Learning:** Running global code format commands (like `pnpm format`) or package installations on untouched repos can generate huge unstructured diffs that violate PR size constraints (like keeping changes under 50 lines). The Biome linter's warnings about unused variables might be false positives for Svelte template values.
**Action:** Only format the specific file that was modified (e.g. `pnpm biome format --write <file>`) and restore untouched formatted files or `pnpm-lock.yaml` to keep the PR focused.
