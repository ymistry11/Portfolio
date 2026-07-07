## 2025-05-14 - [Contact Form Accessibility & Feedback]
**Learning:** Modern SPAs often omit native form feedback, leaving users uncertain about the status of async operations. Combining `.visually-hidden` labels for screen readers with a `status` state for visual feedback (e.g., 'Sending...', 'Message Sent!') provides a robust and accessible UX without cluttering the UI.

**Action:** Always implement a `status` state for async form submissions and provide semantic labels for all inputs, using `.visually-hidden` if the design omits visible labels.

## 2025-05-14 - [CI/CD Accessibility Enforcement]
**Learning:** When `CI=true` is set, `react-scripts` treats ESLint accessibility warnings (like missing `alt` text or `iframe` titles) as fatal errors, blocking the production build. This serves as an excellent gatekeeper for accessibility standards but requires resolving global issues even for micro-UX tasks.

**Action:** Proactively resolve pre-existing accessibility lint errors in the current working area and critical global components to ensure the build passes in CI.
