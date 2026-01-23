# Palette's Journal

## 2025-10-26 - [Immediate Save Feedback]
**Learning:** For synchronous save operations (like localStorage), users feel anxious without explicit feedback. A simple "Saved" indicator that fades out reassures them instantly without needing a full loading state.
**Action:** Always provide visual confirmation for auto-save actions, even if instantaneous.

## 2025-10-26 - [Fade-Out Accessibility]
**Learning:** When fading out elements like status messages, using `visibility` transition with a delay ensures the element is removed from the accessibility tree/visual focus only after the opacity transition completes.
**Action:** Use `transition: opacity 0.3s, visibility 0s linear 0.3s` for accessible fade-outs.
