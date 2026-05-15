## 2026-05-15 - Enhance Navigation Menu Accessibility
**Learning:** Using href="#" for "Home" links triggers accessibility warnings and can cause unexpected scroll behavior in some browsers. Always use a valid fragment identifier (like #home or #top) and ensure the target element exists. Icon-only navigation links are completely inaccessible to screen reader users without descriptive aria-label attributes.
**Action:** Always provide valid href targets for anchor tags and aria-labels for icon-only interactive elements.

## 2026-05-15 - Resolve ESLint Accessibility Warnings
**Learning:** Even small accessibility warnings (missing alt text, missing iframe titles) can significantly degrade the experience for assistive technology users. React uses camelCase for some attributes (like referrerPolicy) that are lowercase in standard HTML.
**Action:** Always run linting and resolve all accessibility warnings before submission. Pay attention to React-specific attribute naming conventions.
