## 2024-05-22 - [Auto-save Feedback Pattern]
**Learning:** Users often distrust "magic" auto-save without feedback. Simple "Saving..." / "Saved" text provides crucial reassurance.
**Action:** When implementing background saves, always provide a visual (and accessible via aria-live) status indicator that fades out after completion.

## 2024-05-22 - [Dark Mode Focus Visibility]
**Learning:** Default browser outlines are often invisible on dark backgrounds (like #1e1e1e).
**Action:** Always define explicit `outline` or `box-shadow` styles for focus states in dark themes, ensuring high contrast (e.g., #91cfff).
