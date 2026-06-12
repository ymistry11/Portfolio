## 2025-05-14 - CI Build Sensitivity to Accessibility Warnings
**Learning:** In projects using `react-scripts` with `CI=true`, accessibility warnings (like missing `iframe` titles or improper `referrerPolicy` casing) are treated as fatal errors, blocking the production build. This ensures high accessibility standards but requires proactive fixing of legacy debt during micro-UX improvements.
**Action:** Always run a production build with `CI=true` early in the process to identify and resolve existing accessibility issues that might block deployment of new improvements.
