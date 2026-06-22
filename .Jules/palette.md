## 2025-05-14 - Fix Nested Interactive Elements and Form Accessibility
**Learning:** Nested interactive elements like `<a>` tags inside `<button>` tags (or vice versa) are invalid HTML and confuse screen readers and keyboard navigation. Additionally, icon-only links require explicit `aria-label` attributes for accessibility.
**Action:** Always use a single semantic tag (either `<a>` for navigation or `<button>` for actions) and style it appropriately. Ensure all icon-only interactive elements have descriptive labels.
