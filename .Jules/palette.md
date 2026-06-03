## 2025-05-15 - Improving Navigation Accessibility and Fragment Identifiers
**Learning:** Icon-only navigation links require descriptive `aria-label` attributes to be accessible to screen reader users. Using `#top` as a fragment identifier with a corresponding `id="top"` on the header is more robust and accessible than using `#` for "back to top" functionality.
**Action:** Always include `aria-label` for icon-only components and prefer explicit fragment IDs for navigation.

## 2025-05-15 - Enhancing Media and Frame Accessibility
**Learning:** `iframe` elements must have a descriptive `title` attribute for screen readers to explain the content of the frame. In React, the HTML `referrerpolicy` must be camelCased as `referrerPolicy`.
**Action:** Ensure all iframes have titles and use proper React naming conventions for attributes.
