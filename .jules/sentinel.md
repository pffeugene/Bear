## 2026-01-29 - [Inline Script Prevention]
**Vulnerability:** Inline scripts (like Service Worker registration in `index.html`) prevent the use of strict Content Security Policy (CSP), requiring `unsafe-inline` which opens the door to XSS.
**Learning:** Moving logic to external files (`script.js`) is necessary to enable strict CSP (`script-src 'self'`).
**Prevention:** Always place JavaScript in `.js` files and avoid inline `<script>` blocks to maintain a secure CSP posture.
