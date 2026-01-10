## 2024-05-22 - [Accessible Status Updates]
**Learning:** Screen readers may not re-announce `aria-live` regions if the text content doesn't change, even if it becomes visible again.
**Action:** Always clear the `textContent` of status elements after they fade out (using `transitionend`) so the next update is treated as new content by assistive technology.
