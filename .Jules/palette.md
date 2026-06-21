## 2025-05-14 - [Strict Accessibility Enforcement in Production Builds]
**Learning:** When `CI=true` is set during `pnpm build` (common in GitHub Actions and this environment), `react-scripts` treats `jsx-a11y` warnings (like missing alt text, invalid hrefs, or missing iframe titles) as fatal errors, blocking the production build.
**Action:** Always run a production build with `CI=true` to identify and resolve global accessibility blockers before submission.

## 2025-05-14 - [Accessible Icon-Only Navigation]
**Learning:** Small, floating navigation menus often use icon-only links for a minimalist aesthetic, but these are completely opaque to screen readers if they lack `aria-label` attributes.
**Action:** Always provide descriptive `aria-label` attributes for icon-only buttons or links, and use a `.visually-hidden` CSS utility class for form labels to preserve visual design while meeting WCAG standards.
