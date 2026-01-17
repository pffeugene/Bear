# Sentinel Journal 🛡️

This journal tracks CRITICAL security learnings, unique vulnerability patterns, and important architectural decisions related to security.

## Entries

## 2025-05-18 - Enabling Strict CSP by Refactoring Inline Scripts
**Vulnerability:** Missing Content Security Policy (CSP) increases XSS risk.
**Learning:** To enable a strict CSP (`script-src 'self'`), all inline scripts (like Service Worker registration) must be moved to external files. The project structure allows appending logic to `script.js` easily.
**Prevention:** Always place application logic in external `.js` files; avoid `<script>` blocks in HTML.
