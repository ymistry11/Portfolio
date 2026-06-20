## 2025-05-14 - React JSX Attribute Casing for Accessibility
**Learning:** React requires camelCase for certain HTML attributes that are lowercase in standard HTML, such as `referrerPolicy` instead of `referrerpolicy`. Using the incorrect casing can lead to ESLint warnings (`react-scripts` projects often treat these as errors in CI) and may impact how the attribute is applied to the DOM.
**Action:** Always use camelCase for attributes like `referrerPolicy`, `crossOrigin`, and `tabIndex` when working in JSX to ensure accessibility compliance and build stability.
