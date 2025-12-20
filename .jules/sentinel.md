# Sentinel Journal

## 2024-05-23 - Initial Security Scan
**Vulnerability:** Inline scripts in index.html prevent strict CSP.
**Learning:** Legacy simple sites often rely on inline scripts for bootstrapping, but this opens XSS risks.
**Prevention:** Move all inline JS to external files and implement Content-Security-Policy with `default-src 'self'`.
