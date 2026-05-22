## 2025-05-14 - Navigation Anchor Accessibility
**Learning:** Using `href="#"` for top-of-page navigation is an accessibility anti-pattern. A better approach is to use `href="#top"` and ensure a corresponding element with `id="top"` exists. In React, this also requires updating any associated state (like `activeNav`) to match the new anchor.
**Action:** Always check for `href="#"` and replace with a semantic anchor like `#top`, ensuring the target ID exists and React state is synchronized.
