## 2026-01-19 - CSP Implementation for Static Site
**Vulnerability:** Lack of Content Security Policy (CSP) and use of inline scripts exposed the application to potential XSS attacks, even with simple local storage usage.
**Learning:** For static sites without server-side headers, `<meta>` tag CSP is a valid and effective alternative. Moving inline service worker registration to the main script file allows for a stricter `script-src 'self'` policy.
**Prevention:** Always bundle service worker registration in external scripts and use strict CSP meta tags for static hosting environments.