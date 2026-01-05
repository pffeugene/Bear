## 2024-04-20 - [CSP Implementation & Inline Scripts]
**Vulnerability:** Missing Content Security Policy (CSP) and usage of inline scripts in `index.html`.
**Learning:** Even simple PWAs require strict CSP to prevent XSS. Inline scripts block the ability to use `script-src 'self'`, forcing weaker policies like `'unsafe-inline'`.
**Prevention:** Moved logic to `script.js` and applied `default-src 'self'` to enforce script execution from trusted local sources only.
