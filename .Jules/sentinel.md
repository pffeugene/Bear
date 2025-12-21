# Sentinel's Journal

## 2024-05-22 - Missing Content Security Policy
**Vulnerability:** The application lacked a Content Security Policy (CSP), which increases the risk of Cross-Site Scripting (XSS) attacks.
**Learning:** Even simple static applications should have a CSP to prevent execution of unauthorized scripts.
**Prevention:** Always include a strict CSP header or meta tag in the HTML.
