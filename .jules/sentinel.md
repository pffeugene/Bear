## 2024-05-23 - Content Security Policy (CSP) Implementation
**Vulnerability:** The application lacked a Content Security Policy (CSP), making it vulnerable to Cross-Site Scripting (XSS) attacks. Inline scripts were also present, which complicates CSP enforcement.
**Learning:** Even simple static PWAs benefit from strict CSP. Moving inline scripts to external files allows for cleaner `default-src 'self'` policies without needing nonces or hashes.
**Prevention:** Enforce `default-src 'self'` in all future projects and avoid inline event handlers or scripts.
