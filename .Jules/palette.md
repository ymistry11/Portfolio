## 2025-05-14 - Accessible Form Feedback and Global ARIA Labels

**Learning:** In legacy React portfolios, form feedback and ARIA labels are often missing, leading to poor screen reader support and confusing UX for async operations. Specifically, using `#` as a Home link href is an accessibility anti-pattern that can be fixed by defining a clear `#top` anchor in the Header. Additionally, adding visually hidden labels to forms preserved the aesthetic while meeting semantic requirements.

**Action:** Always verify if a `#top` anchor exists when using back-to-top or Home links. Implement a `status` state for all async form submissions to provide immediate visual feedback.
