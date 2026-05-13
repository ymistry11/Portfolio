## 2025-05-15 - [Semantic HTML: No Nested Interactive Elements]
**Learning:** Nesting interactive elements like `<button>` inside `<a>` is invalid HTML and causes significant issues for screen readers, as they may fail to announce the link or the button correctly, and it breaks the expected focus behavior.
**Action:** Always use a single interactive element (either `<a>` or `<button>`) and style it as needed. For external navigation, use `<a>` with proper `rel="noreferrer"` and `target="_blank"` attributes.
