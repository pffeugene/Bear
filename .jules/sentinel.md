## 2025-12-24 - [CSP Implementation & Inline Scripts]
**Vulnerability:** Inline scripts in `index.html` prevent the implementation of a strict Content Security Policy (CSP), leaving the application vulnerable to XSS attacks if future vulnerabilities allow script injection.
**Learning:** To enforce `script-src 'self'`, all inline scripts must be moved to external files. The Service Worker registration logic was inline and needed relocation to `script.js`.
**Prevention:** Always place JavaScript logic in external `.js` files. Use CSP meta tags or headers early in development to catch violations.
