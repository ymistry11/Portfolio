## 2025-05-14 - Accessible Form Feedback Pattern
**Learning:** Providing immediate, descriptive feedback on form submissions (loading, success, error) significantly improves perceived performance and reduces user anxiety. Coupling this with visually-hidden labels ensures the form is fully accessible without altering the intended visual design.
**Action:** Use a 'status' state machine ('idle' | 'sending' | 'sent' | 'error') and a `.visually-hidden` utility class for all future form implementations.
