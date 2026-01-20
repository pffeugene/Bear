## 2024-05-22 - Immediate Feedback for LocalStorage Sync
**Learning:** For instantaneous local operations like localStorage, users need confirmation that data is saved. Using a transient 'Saved' message without a loading spinner reduces anxiety and matches the speed of the interaction.
**Action:** Use the `showSaved()` pattern with a 2s timeout for any future synchronous save operations.
