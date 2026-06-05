## 2025-05-14 - Navigation Accessibility and Semantic Anchors
**Learning:** Using `href="#"` for "scroll to top" functionality triggers `jsx-a11y/anchor-is-valid` warnings and is less accessible than using a named anchor. React also requires specific casing for certain HTML attributes like `referrerPolicy`.
**Action:** Always use `#top` (and ensure a corresponding `id="top"` exists) for home/top links, and verify React-specific prop casing for micro-UX improvements.
