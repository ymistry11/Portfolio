## 2025-05-14 - [Accessibility Blockers in CI]
**Learning:** In projects where `CI=true` is set during the build, accessibility warnings (like `jsx-a11y/alt-text`) are treated as fatal errors, blocking production deployments.
**Action:** Always run a production build with `CI=true` early to identify and resolve these blockers alongside planned UX improvements.

## 2025-05-14 - [Semantic HTML for Interactive Elements]
**Learning:** Nesting interactive elements (e.g., `<a>` inside `<button>`) is invalid HTML and causes issues with screen readers and keyboard navigation.
**Action:** Use a single semantic tag (e.g., `<a>` for external links) and apply button styling classes directly to it.
