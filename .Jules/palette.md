## 2025-05-14 - Accessible Forms with Visual Placeholders
**Learning:** Form inputs that only use placeholders for identification are inaccessible to screen readers and lose their context once the user starts typing.
**Action:** Always provide associated <label> elements for every input. If the design does not include visible labels, use a .visually-hidden utility class to maintain accessibility while preserving the visual aesthetic.

## 2025-05-14 - Iframe Accessibility
**Learning:** Screen readers encounter iframes as embedded documents and need a descriptive title to understand what the content is without having to enter it.
**Action:** Ensure every <iframe> element has a descriptive `title` attribute (e.g., `title="Location Map"`).

## 2025-05-14 - Mailto Link Behavior
**Learning:** Using `target="_blank"` or `target="#"` on `mailto:` links can cause modern browsers to open an unnecessary blank tab or window in addition to the system's email client.
**Action:** Omit the `target` attribute for `mailto:` links to ensure a smoother transition to the email application.
