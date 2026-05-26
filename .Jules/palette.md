## 2025-05-15 - React Accessibility & Link Patterns
**Learning:** In React, standard HTML attributes like `referrerpolicy` must be camelCased to `referrerPolicy`. Additionally, nesting `<a>` inside `<button>` is invalid HTML and confuses screen readers. For mailto links, using any `target` attribute (like `target="#"`) often results in unnecessary blank browser tabs being opened before the email client launches.
**Action:** Always verify camelCase for React props, ensure interactive elements are not nested, and omit `target` from `mailto:` anchors.

## 2025-05-15 - Linting for Legacy React Apps
**Learning:** Modern ESLint (v10+) may fail to find older configurations like `react-app` without complex flat-config migrations.
**Action:** Use `npx eslint@8 src --ext .js,.jsx` to maintain compatibility with legacy `react-scripts` projects during accessibility audits.
