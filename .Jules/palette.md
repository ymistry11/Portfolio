# Palette's Journal - Critical UX/Accessibility Learnings

## 2025-05-15 - Building Blocking Accessibility
**Learning:** In projects using `react-scripts` with `CI=true`, ESLint accessibility warnings (jsx-a11y) are treated as fatal errors, preventing production builds.
**Action:** Always prioritize fixing accessibility issues identified by the linter as they directly impact the deployment pipeline and user inclusivity.
