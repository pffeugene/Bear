## 2024-05-23 - [Missing Content Security Policy]
**Vulnerability:** The application lacked a Content Security Policy (CSP), making it vulnerable to Cross-Site Scripting (XSS) and other code injection attacks.
**Learning:** Even simple static sites need CSP to prevent execution of unauthorized scripts. The project documentation claimed strict CSP existed, but it was missing from the actual code.
**Prevention:** Always verify security controls in the code, do not rely on documentation alone. Added a strict CSP meta tag and moved inline scripts to external files to comply.
