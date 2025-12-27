## 2025-12-27 - [CSP Enforcement]
**Vulnerability:** The application relied on inline scripts for Service Worker registration, preventing the use of a strict Content Security Policy (CSP).
**Learning:** `script-src 'self'` is mutually exclusive with inline scripts. Code must be refactored into external files before strict CSP can be applied.
**Prevention:** Always place JavaScript logic in external `.js` files. Use `script-src 'self'` to prevent XSS via inline injection.
