## 2025-05-14 - Redundant Interactive Nesting
**Learning:** Nesting an `<a>` inside a `<button>` creates redundant focus points and confuses screen readers. It's better to style the anchor directly as a button.
**Action:** Apply button utility classes directly to the `<a>` tag and avoid wrapping it in a `<button>` element.

## 2025-05-14 - Semantic Form Accessibility
**Learning:** Using only placeholders for form identification is insufficient for screen readers. Using visually hidden labels preserves the UI design while ensuring accessibility.
**Action:** Always include a `<label>` with a corresponding `id` for every form input, using a `.visually-hidden` utility class for layout preservation.
