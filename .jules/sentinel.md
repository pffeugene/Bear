## 2024-05-24 - CSP Implementation in Static PWA
**Vulnerability:** Missing Content Security Policy (CSP) and use of inline scripts in `index.html`.
**Learning:** Even simple static PWAs are vulnerable to XSS if a malicious script can be injected. Inline scripts prevent the use of strict CSP (`script-src 'self'`), leaving the application open to `unsafe-inline` attacks.
**Prevention:** Always move logic to external JS files and implement a strict CSP header or meta tag: `default-src 'self'`. This ensures only trusted code from the origin is executed.
