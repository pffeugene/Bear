## 2024-03-20 - Missing CSP Implementation
**Vulnerability:** The application lacked a Content Security Policy (CSP) despite expectations, and used inline scripts for Service Worker registration.
**Learning:** Documentation and memory can drift from implementation reality. Manual verification of security controls is essential.
**Prevention:** Implement automated checks for CSP presence in build or deploy pipelines to ensure security headers are always applied.
