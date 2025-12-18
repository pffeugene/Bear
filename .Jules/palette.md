## 2024-05-22 - [Autosave Status Race Conditions]
**Learning:** When implementing "Saving/Saved" status with delayed fade-outs, always use a separate timeout variable for the fade effect.
**Action:** Clear both the "show saved" timeout AND the "fade out" timeout on every input event to prevent the UI from disappearing while the user is still typing.
