## 2025-05-14 - [Accessibility and Semantic HTML Fixes]
**Learning:** In React/JSX, nesting interactive elements like `<a>` tags inside `<button>` tags is an accessibility violation and can cause issues with screen readers and focus management. Also, `href="#"` should be replaced with a valid target like `#top` to comply with accessibility standards.
**Action:** Always check for nested interactive elements and replace `href="#"` with meaningful fragments. Add `aria-label` to icon-only links/buttons and `title` to `iframe` elements.
