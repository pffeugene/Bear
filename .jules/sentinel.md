## 2026-01-10 - Enforcing Strict Content Security Policy
**Vulnerability:** Missing CSP header allowed potential XSS to execute arbitrary inline scripts or load external resources.
**Learning:** Even simple static apps need CSP. Inline scripts (like SW registration) are convenient but block strict CSP implementation.
**Prevention:** Always use external JS files for logic. Start with `default-src 'self'` and add exceptions only as needed.
