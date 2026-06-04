## 2025-05-14 - Navigation Link Validity
**Learning:** Using `href="#"` for "Home" links in single-page React apps triggers `jsx-a11y/anchor-is-valid` warnings and is poor for accessibility as it doesn't provide a clear destination.
**Action:** Always use a valid fragment like `href="#top"` and ensure a corresponding `id="top"` is present on the page's root or header element.
