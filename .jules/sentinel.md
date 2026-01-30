## 2026-01-30 - Enforcing Content Security Policy
**Vulnerability:** The application lacked a Content Security Policy (CSP), allowing potential execution of malicious scripts from unauthorized sources, and used inline scripts which are hard to secure.
**Learning:** Legacy or simple applications often rely on inline scripts for convenience (e.g., Service Worker registration), which prevents the adoption of strict CSPs.
**Prevention:** Always externalize scripts to `.js` files and start projects with a strict `default-src 'self'` CSP to prevent XSS surface area from growing.
