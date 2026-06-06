## 2025-05-14 - Navigation Anchor Accessibility
**Learning:** Using `href="#"` for top-of-page navigation is semantically invalid and triggers `jsx-a11y/anchor-is-valid` warnings. In React apps where navigation state is tied to the hash, updating this requires synchronized changes across the anchor ID, the `href`, and the component's internal state.
**Action:** Always prefer `href="#top"` with a corresponding `id="top"` on the header, and ensure any related `activeNav` state or click handlers are updated to match the new fragment.
