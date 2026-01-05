## 2026-01-05 - Immediate Feedback for Sync Actions
**Learning:** Synchronous save operations (like localStorage) often lack feedback because they are instant. Users don't trust silent saves. Immediate 'Saved' text that fades out provides necessary reassurance without the complexity of a loading spinner.
**Action:** Always provide explicit, transient feedback for background save operations, even if they are synchronous.
