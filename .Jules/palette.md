# Palette's Journal - Yash's Portfolio

## 2025-05-14 - Initial Accessibility Audit
**Learning:** Pre-existing accessibility warnings in components like `Header.jsx`, `Nav.jsx`, and `Contact.jsx` (e.g., missing alt text, invalid hrefs, missing iframe titles) block the production build when `CI=true`. Resolving these is a prerequisite for any further enhancements.
**Action:** Prioritize fixing build-blocking `jsx-a11y` errors before implementing micro-UX features.

## 2025-05-14 - Navigation Consistency
**Learning:** The home navigation link uses `href="#"`, which is both an accessibility warning and less precise than targeting a specific ID like `#top`.
**Action:** Use `#top` for home links and ensure the target element exists.
