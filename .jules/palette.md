## 2024-05-23 - Accessible Autosave Feedback
**Learning:** Users lack confidence in autosave without explicit feedback, and screen readers miss dynamic updates unless `aria-live` is used.
**Action:** Always pair visual "Saved" status with `aria-live="polite"` for non-disruptive announcements.

## 2024-05-23 - Focus Visibility in Dark Mode
**Learning:** Default browser focus rings are often invisible on dark backgrounds (#1e1e1e).
**Action:** Force high-contrast outlines (`outline: 2px solid #91cfff`) for all interactive elements in dark themes.
