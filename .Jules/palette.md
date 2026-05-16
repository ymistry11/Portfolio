## 2025-05-14 - Navigation Accessibility and PR Hygiene

**Learning:** Micro-UX improvements must be strictly scoped to ONE feature per PR and stay under 50 lines. Accessibility fixes like adding `aria-label` and `title` to icon-only navigation links are essential for screen reader and desktop users. Fragments like `href="#"` should be replaced with `href="#top"` and supported by a matching `id="top"` in the header.

**Action:** Ensure only targeted files are modified. Avoid committing `pnpm-lock.yaml` unless explicitly required. Use `restore_file` to revert accidental secondary improvements that exceed the scope of "ONE" micro-UX change.
