## 2026-06-27 - [Handling CI build blockers]
**Learning:** In projects where `CI=true` is enforced during build, pre-existing accessibility warnings (like missing alt text or invalid hrefs) act as fatal errors. These must be resolved globally to allow any deployment or verification of new features.
**Action:** Always check for and resolve pre-existing ESLint warnings in the `src` directory before attempting a production build or PR submission.
