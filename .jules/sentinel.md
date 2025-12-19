## 2024-05-23 - Content Security Policy Implementation
**Vulnerability:** Missing Content Security Policy (CSP) allowed potential Cross-Site Scripting (XSS) and other injection attacks.
**Learning:** Static HTML files with inline scripts require refactoring (moving scripts to external files) to support strict CSPs like `script-src 'self'`.
**Prevention:** Always implement a strict CSP (`default-src 'self'`) and avoid inline scripts/styles to enforce a strong security boundary.
