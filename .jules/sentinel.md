# Sentinel Journal

## 2024-10-24 - Inline Scripts Prevent Strict CSP
**Vulnerability:** The application used an inline script for Service Worker registration, which prevents the implementation of a strict Content Security Policy (CSP) without using 'unsafe-inline'.
**Learning:** Even simple boilerplates often rely on inline scripts, creating a default security posture that is hard to harden later without refactoring.
**Prevention:** Always place JavaScript in external files (`.js`) from the start to allow for `default-src 'self'` CSP policies.
