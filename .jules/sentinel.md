## 2024-05-23 - CSP Implementation
**Vulnerability:** Missing Content Security Policy (CSP) and inline scripts in index.html.
**Learning:** Even simple PWAs need CSP to prevent XSS. Inline scripts block strict CSP adoption.
**Prevention:** Always move JS to external files and use 'self' policy by default.
