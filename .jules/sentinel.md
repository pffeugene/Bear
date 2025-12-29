## 2024-05-22 - [Static Site CSP Implementation]
**Vulnerability:** Inline scripts in `index.html` prevented the implementation of a strict Content Security Policy (CSP), leaving the application vulnerable to XSS attacks despite the intent to be secure.
**Learning:** Static sites without a build process often resort to inline scripts for initialization (like Service Workers), which directly conflicts with strict CSP (`script-src 'self'`).
**Prevention:** Move all initialization logic, including Service Worker registration, into external JavaScript files (`script.js`). This allows for a strict CSP header without needing nonces or hashes, which are difficult to manage in a pure static environment.
