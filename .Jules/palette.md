## 2025-05-14 - [Accessibility of Icon-Only Links and Interactive Elements]
**Learning:** Icon-only navigation and social links are inaccessible to screen reader users without proper ARIA labels. Additionally, nesting interactive elements like `<a>` inside `<button>` is invalid HTML and confuses assistive technologies.
**Action:** Always provide `aria-label` for icon-only interactive elements and ensure semantic HTML by using appropriate tags (e.g., don't nest links inside buttons).
