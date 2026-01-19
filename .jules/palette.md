## 2024-05-22 - [Immediate Save Feedback]
**Learning:** Users typing in auto-save forms often feel anxious without explicit confirmation. Even synchronous operations like localStorage benefit from visual feedback. Using `aria-live="polite"` ensures this feedback is accessible without interrupting the user's flow.
**Action:** Always pair auto-save mechanisms with a subtle, non-blocking visual indicator that fades out automatically. Ensure the indicator reserves layout space (min-height) to prevent UI jumps.
