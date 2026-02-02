## 2026-02-02 - Immediate Feedback for Autosave
**Learning:** Synchronous save operations (like localStorage) must use immediate 'Saved' feedback instead of loading states to reduce user anxiety.
**Action:** Use visual feedback (opacity transition) + screen reader announcement (aria-live) for local operations.
