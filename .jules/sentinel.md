## 2026-02-06 - Missing Content Security Policy
**Vulnerability:** The application lacked a Content Security Policy (CSP) and relied on inline scripts for Service Worker registration.
**Learning:** Despite documentation suggesting a high security posture, basic headers were missing. Inline scripts prevent the use of strict CSP.
**Prevention:** Always implement strict CSP (`default-src 'self'`) and move all JavaScript to external files.
