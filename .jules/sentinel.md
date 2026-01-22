## 2025-02-18 - Content Security Policy & Inline Scripts
**Vulnerability:** The application relied on inline scripts, preventing the implementation of a strict Content Security Policy (CSP), leaving it vulnerable to XSS attacks if any injection point were found.
**Learning:** Static sites often use inline scripts for quick initialization (like Service Workers), but this compromises security posture by requiring `unsafe-inline`.
**Prevention:** Always externalize JavaScript logic to separate files (`script.js`) and implement a strict CSP (`default-src 'self'`) from the start, even for simple static apps.
