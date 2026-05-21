# Palette's Journal - Critical Learnings Only

## 2025-05-14 - Navigation and Image Accessibility Polish
**Learning:** Icon-only navigation links and generic `#` anchors are common accessibility gaps in portfolio sites. Using `#top` with a corresponding ID on the header provides a more robust "scroll to top" experience that complies with accessibility standards. Descriptive `alt` text and `iframe` titles are also frequently overlooked but essential for screen reader users.
**Action:** Always check for generic `#` links and icon-only elements early in the audit. Ensure `id="top"` is present when recommending `#top` as a fix.
