# Findings to fix (the review of the whole change)

## Important (blocking)

**1. No test holds that leaving the screen of a map run closes the window of the large map.**

- **Place:** `src/browser/view/run-entry.ts:316` (`runScreen.leave();`); `tests/view/map-window.test.mjs`, the case "leaving the screen" (line 252) and line 282.
- **What is wrong:** D-1100 says the window "closes too when the player leaves the screen of the map run". The window is drawn over the page and not in the screen, so hiding the screen does not hide it: that single call is what closes it. The tests call `game.screen.leave()` on the screen themselves, so they show that the method works and not that the game calls it. *Verification* of D-1100 does not name this part as unchecked (WAY-419).
- **Evidence:** I removed the line in a working copy.
  - 36 test files of `tests/view` ran: `map-window.test.mjs` and every file that names `createGameView` or `run-entry` or uses `page-setup.mjs`. All 398 tests passed.
  - `tests/browser` holds no mention of „Powiększ” or of the window.
  - In Chromium, with the line removed and the game rebuilt, the window stayed open over the screen Mapy after the browser's back, with its tile still marked, and still stood after forward. With the line in place it closed and left no mark.
- **Why it matters:** the call can be lost in any later change of `run-entry.ts` with every test green, and the player then has a window of a map run over another screen.
- **What would settle it:** a test that opens the window in the game made by `createGameView` (or the page), goes to another screen by its address, and reads that the window is gone.
- **Kept beside this report:** `review-whole-wiring-probe.txt` (commands and output), `review-whole-acts-probe.test.mjs` (the browser probe).

## Minor (within the task)

**2. The comment of the new phone block does not name D-396.** `src/browser/run-screen.css:1597-1602`. The styleguide's rule of the two layouts asks each `@media (width < 1280px)` block for a comment naming D-396, the source of the 1280 px threshold. This one names D-1100 alone. Within the task; one word. Some older blocks of the file lack the name too, which is outside the task.
