## 2025-05-15 - Enhancing Form Submission Feedback
**Learning:** Users lack clarity on the status of asynchronous operations (like email sending) without explicit visual feedback. Providing "Sending...", "Success", and "Error" states prevents duplicate submissions and reduces user anxiety.
**Action:** Always implement a submission status state for forms and disable the submit button during the "sending" phase.

## 2025-05-15 - Accessible Navigation and Identifiers
**Learning:** Using `#` as a link target is inaccessible and confusing for screen readers. Using descriptive IDs like `#top` and corresponding `aria-label` attributes on icon-only navigation links provides necessary context.
**Action:** Replace placeholder `#` links with specific section IDs and ensure all icon-only links have descriptive ARIA labels.
