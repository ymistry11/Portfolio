## 2025-05-14 - Build-blocking Accessibility Warnings in CI
**Learning:** In projects where `CI=true` is set (common in `react-scripts` environments), standard accessibility warnings such as missing `alt` text, invalid `href` values, or missing `iframe` titles are treated as fatal errors, preventing a successful production build.
**Action:** Always run a production build with `CI=true` early in the process to identify and resolve global accessibility blockers that might otherwise be overlooked during local development.

## 2025-05-14 - Interactive Element Nesting
**Learning:** Nesting interactive elements (e.g., an `<a>` tag inside a `<button>`) is invalid HTML. This pattern causes issues with screen readers, which may only announce one of the elements, and can lead to unpredictable keyboard navigation behavior.
**Action:** Apply button styling directly to anchor tags using existing design system classes (like `.btn`) instead of wrapping them in `<button>` elements.
