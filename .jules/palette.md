## 2024-05-23 - Accessibility of Fading Status Messages
**Learning:** Screen readers may re-announce hidden content if it is only visually hidden with `opacity: 0`.
**Action:** Always clear `textContent` of status elements after the visual transition ends (using `transitionend` event) to ensure the accessible tree reflects the visual state.
