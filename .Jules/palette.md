## 2025-05-15 - Contact Form Feedback and Global Accessibility

**Learning:** In projects using `react-scripts` with `CI=true`, pre-existing accessibility warnings in unrelated components (like missing `alt` text or invalid `href="#"`) can block the entire build process. Implementing micro-UX improvements often requires resolving these "accessibility debt" blockers to ensure a successful production build and deployment.

**Action:** When working on a specific component, check for global accessibility issues that might block CI. Grouping minor, related accessibility fixes (like adding ARIA labels to a navigation bar) with the main UX improvement helps maintain a healthy, buildable codebase without exceeding the PR scope significantly.
