## 2025-05-14 - Navigation to Top of Page
**Learning:** Using `href="#"` for "Home" or "Scroll to Top" links is considered invalid by `jsx-a11y/anchor-is-valid` and can lead to inconsistent behavior. A more robust and accessible pattern is to use a specific fragment like `href="#top"` and ensure the target element has the corresponding `id`.
**Action:** Always implement a dedicated `#top` anchor in the header and update navigation links to target it, ensuring React state management (e.g., `activeNav`) is also synchronized.
