# Palette UX/Accessibility Journal

## 2025-05-14 - Navigation Accessibility and PR Hygiene
**Learning:** For floating, icon-only navigation bars, using `aria-label` is essential for screen reader support. Additionally, using a valid target like `#top` instead of `#` prevents broken anchor warnings and provides a clearer navigation intent.
**Action:** Always include `aria-label` for icon-only buttons/links. Ensure `href` points to a valid ID.

**Learning:** Automated verification artifacts (screenshots, logs, test scripts) must be cleaned up before submission to keep the repository clean and avoid bloat.
**Action:** Double-check `list_files` before final submission to ensure no temporary files are being committed.
