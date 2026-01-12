## 2024-05-22 - "Saved" Status Feedback Pattern
**Learning:** Users lack confidence in autosave without explicit feedback. Using `aria-live` with a transition-based fade-out provides accessible, non-intrusive reassurance.
**Action:** Always pair autosave inputs with a "Saved" status indicator that clears itself after a short delay. Ensure screen readers receive updates via `role="status"`.
