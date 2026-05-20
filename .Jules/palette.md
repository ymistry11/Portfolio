## 2025-05-15 - Navigation Accessibility
**Learning:** Floating, icon-only navigation menus are common in portfolio sites but often lack semantic meaning and proper labels for screen readers. Using `#` as a link target is also problematic for accessibility.
**Action:** Always provide `aria-label` for icon-only links and use a valid fragment like `#top` (ensuring a corresponding ID exists) for home navigation.
