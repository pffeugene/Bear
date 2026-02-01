# Sentinel Journal 🛡️

## 2025-01-15 - Missing Security Headers & Inline Scripts
**Vulnerability:** The application lacked a Content Security Policy (CSP) and Referrer Policy, and used inline scripts for Service Worker registration, increasing XSS risk.
**Learning:** "Memory" or external documentation claimed these protections existed, but the codebase did not reflect this. Trust code, not claims.
**Prevention:** Implement strict CSP (`default-src 'self'`) immediately on project setup and use linter rules to ban inline scripts.
