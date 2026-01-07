# Sentinel Journal 🛡️

## 2025-02-19 - Missing Content Security Policy
**Vulnerability:** The application lacked a Content Security Policy (CSP) and used inline scripts (`<script>...`), making it vulnerable to Cross-Site Scripting (XSS) attacks. Without CSP, an attacker who manages to inject a script can execute arbitrary code, exfiltrate local storage data, or hijack the user session.
**Learning:** Even simple offline-first applications need CSP to prevent XSS. Inline scripts block the ability to enforce a strict CSP (`script-src 'self'`).
**Prevention:** Enforce `default-src 'self'` via a meta tag and move all JavaScript logic to external files (`script.js`).
