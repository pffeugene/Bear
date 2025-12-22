## 2025-05-18 - Autosave Feedback & Labeling
**Learning:** Users often feel anxious about implicit autosave features. Providing visual feedback (even if the save is instant) builds trust. Also, placeholders are not replacements for labels; `aria-label` is essential for inputs where visual labels are omitted for design minimalism.
**Action:** Always include a "Saving..." -> "Saved" state for autosave inputs, and ensure `aria-label` is present if `label` is missing.
