## 2025-05-14 - Navigation Accessibility and Standards Fixes
**Learning:** Using `#` as an anchor for "Home" navigation can be problematic for accessibility and user expectations. Providing a concrete `id="top"` target is more robust. Also, nesting `<a>` inside `<button>` is a common but invalid HTML pattern that breaks screen reader behavior.
**Action:** Always ensure top-of-page links have a valid ID target and audit interactive elements for invalid nesting.
