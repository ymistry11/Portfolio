# Palette's UX & Accessibility Journal

## 2025-05-14 - Accessible Top-of-Page Navigation
**Learning:** Using `href="#"` for "Home" or "Scroll to top" links triggers accessibility warnings (jsx-a11y/anchor-is-valid) and can be confusing for screen readers. A better pattern is to use a valid fragment like `href="#top"` and ensure a corresponding `id="top"` exists, typically on the `<header>` element.
**Action:** Replace `href="#"` with `href="#top"` and add `id="top"` to the header component.
