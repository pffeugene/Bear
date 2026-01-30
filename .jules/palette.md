# Palette Journal

## 2025-02-24 - [Accessibility] Status Messages
**Learning:** Visual-only status messages (like "Saved") are invisible to screen readers without ARIA attributes.
**Action:** Always add `aria-live="polite"` (or `role="status"`) to feedback containers so updates are announced.

## 2025-02-24 - [UX] Autosave Feedback
**Learning:** Immediate local saves create user anxiety if not confirmed visually.
**Action:** For synchronous ops, use immediate text feedback (no spinner) that fades out, reassuring the user without interrupting flow.
