## 2025-05-14 - Navigation Accessibility and Semantic Anchors

**Learning:** Using `#` as an anchor `href` is considered invalid for accessibility (violates `jsx-a11y/anchor-is-valid`). A valid, descriptive fragment like `#top` should be used instead, paired with a corresponding `id` on the target element (usually the `<header>`). When implementing this in React, it's crucial to also update any associated state (like `activeNav`) to keep the UI in sync.

**Action:** Always replace empty `#` anchors with valid fragments like `#top` and ensure the target element exists in the DOM. Update React state and event handlers to match the new anchor value.
