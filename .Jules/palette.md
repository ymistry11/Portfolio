## 2025-05-14 - Navigation Accessibility and Consistency
**Learning:** Updating a top-of-page navigation link from `href="#"` to `href="#top"` requires adding a corresponding `id="top"` to the header element to satisfy accessibility rules. Additionally, when using React state to track active navigation items, ensure the state values and `onClick` handlers are updated to match the new anchor fragment for logical consistency.
**Action:** Always verify that `#top` anchors have a target in the DOM and keep React state synchronized with anchor changes.
