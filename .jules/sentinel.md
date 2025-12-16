# Sentinel's Journal

## 2024-10-24 - Missing Content Security Policy
**Vulnerability:** The application lacked a Content Security Policy (CSP), leaving it vulnerable to potential Cross-Site Scripting (XSS) and data injection attacks if the application logic were to expand or if an XSS vector was introduced.
**Learning:** Even simple, client-side PWAs benefit from "Defense in Depth". A strict CSP can prevent execution of unauthorized scripts and restriction of resources.
**Prevention:** Implemented a strict CSP meta tag in `index.html` and moved inline scripts to external files to avoid `'unsafe-inline'`.
