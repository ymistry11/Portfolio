## 2025-05-14 - [Semantic HTML & Link Safety]
**Learning:** Nesting `<a>` inside `<button>` is invalid HTML and breaks screen reader expectations. Additionally, `mailto:` links should not have `target="_blank"` as it often opens a redundant blank tab. In React, `referrerPolicy` must be camelCased.
**Action:** Use styled `<a>` tags for links that look like buttons. Remove `target` from mailto links. Always use `referrerPolicy` in JSX.
