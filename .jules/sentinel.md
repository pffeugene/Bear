## 2025-12-25 - [Inline Script CSP Violation]
**Vulnerability:** Inline Service Worker registration in `index.html` prevented strict CSP implementation.
**Learning:** Even simple inline scripts block the ability to use `script-src 'self'`, weakening XSS protection.
**Prevention:** Always place application logic in external JS files to enable strict Content Security Policy.
