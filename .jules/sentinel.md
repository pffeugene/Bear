# Sentinel Journal

## 2025-02-19 - Missing Content Security Policy
**Vulnerability:** The application lacked a Content Security Policy (CSP) and used inline scripts, making it vulnerable to XSS attacks if any injection point was found.
**Learning:** Even simple "offline" apps need CSP because they load in browsers that don't distinguish between local and remote context for XSS. Inline scripts block the ability to use a strict CSP.
**Prevention:** Always implement a strict `default-src 'self'` CSP from the start and avoid inline event handlers or scripts.
