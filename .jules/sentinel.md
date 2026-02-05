# 🛡️ Sentinel's Journal

## 2025-02-18 - [Initial Security Scan]
**Vulnerability:** Missing Content Security Policy (CSP) and usage of inline scripts.
**Learning:** Static sites often neglect CSP because they seem "simple", but they are still vulnerable to XSS if compromised or if third-party scripts are injected. Inline scripts prevent strict CSP.
**Prevention:** Implement strict CSP headers/meta tags and move all JS to external files.
