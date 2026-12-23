# Findings of the red run of the browser step on GitHub

## Important

### C1. The scroll scenario fails on Linux on the healthy game

- **Place:** `tests/browser/screen-acts.test.mjs`, the test "every screen longer than the window keeps each tab in sight on top and open to a tap as it scrolls".
- **What happened:** https://github.com/mariusznazar/loop2/actions/runs/51371275311 on 905abf80 (plus a temporary workflow file), ubuntu-24.04: all 10 jobs fail, 31 of 32 tests pass, `ERR_ASSERTION: run, the tab 1, phone layout, scrolled by 40 px: no tab in sight` (actual false, expected true). The same step passed 32 of 32 on Windows, and all 10 jobs passed on 7405ddd2, before the fix.

Contradiction: no
