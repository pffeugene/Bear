## 2024-05-22 - Accessibility & Feedback Patterns
**Learning:** Users lack confidence in autosave without explicit feedback ("Сохранено"), causing anxiety. Screen readers miss dynamic status updates without `aria-live`.
**Action:** Always pair `localStorage` autosave with a visual and semantic status indicator (`aria-live="polite"`).
