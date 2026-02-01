## 2026-02-01 - Accessible Status Messages
**Learning:** Screen readers might not re-announce an `aria-live` region if the text content changes to the same value (e.g. "Saved" -> "Saved"). To ensure re-announcement, the content must be cleared after the message is visually hidden.
**Action:** When implementing transient status messages, always clear the text content after the visual fade-out completes.
