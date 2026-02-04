## 2025-05-15 - Prevent Layout Shift on Status Messages
**Learning:** Status messages that appear dynamically can cause annoying layout shifts if the container collapses when empty.
**Action:** Always reserve space (min-height) for status containers like #thought, even when empty.
