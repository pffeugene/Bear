## 2024-05-22 - [Strict CSP Implementation]
**Vulnerability:** Missing Content Security Policy (CSP) and use of inline scripts exposed the application to Cross-Site Scripting (XSS) attacks.
**Learning:** Even simple static apps need CSP to prevent script injection. Inline scripts (like SW registration) are common but incompatible with strict CSP.
**Prevention:** Enforce `default-src 'self'` and move all logic, including Service Worker registration, to external JS files.
