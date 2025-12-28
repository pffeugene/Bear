## 2025-12-28 - CSP Implementation
**Vulnerability:** Lack of Content Security Policy (CSP) allowed potential execution of malicious scripts (XSS).
**Learning:** Even simple apps need CSP. Inline scripts (like SW registration) are blocked by strict CSP, requiring refactoring to external files.
**Prevention:** Always use strict CSP (`default-src 'self'`) and avoid inline scripts/styles from the start.
