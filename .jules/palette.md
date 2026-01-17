## 2024-05-22 - Accessible Status Feedback
**Learning:** For auto-save features, using `aria-live="polite"` on a status element ensures screen reader users are aware of the save action without interrupting their flow, while visual users get a subtle reassurance.
**Action:** Always pair visual status updates (like "Saved") with `role="status"` and `aria-live="polite"`.
