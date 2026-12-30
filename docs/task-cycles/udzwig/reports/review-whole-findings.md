# Findings for the fix — Minor findings of the review of the whole change, in the reviewer's words

## Minor

1. **No test holds the height of the backpack at „Restart” after a death that took the ranks.** Within the task.
   - Place: `src/browser/sim/game.ts:478-481` (`teamAndHolderAtRestart`, the condition `run.deathSettlement?.kind === "progressLost"`); the test belongs in `tests/sim/strong-back.test.mjs`, beside the case of „Restart” at line 203.
   - What: the task asks for it in its own words („Restart” counts the backpack from the skills of the map run it replaces, and after a death that took the progress from those the character was left with, D-200). The code does it. The new tests cover only the first half, a restart from a pause.
   - Why it matters: if the condition broke, a character that lost its ranks would be asked for a whole set as large as its former backpack. With 15 pieces in the chest and a former height of 17, „Restart” would stay off for a set the new backpack cannot hold, and no test would say so.
   - Evidence: in the mutation run both mutants of the condition survived (condition replaced by `false`; the literal replaced by an empty string). With the condition set to `false` by hand, 16 further files that touch restarts, deaths and the whole set passed, 220 of 220: `tests/sim/` death, whole-take, wait-switch, waited-things, waiting-loop, waiting-minutes, waiting-report, saved-game-waiting, judging-whole-take, team, gear-transfer, character-maps; `tests/view/` restart-waiting, run-header, end-window, waiting-card. The existing case in `tests/sim/death.test.mjs:502` holds the skills of the new map run, not the height the whole set is measured at.
   - The unchanged code is right: the probe `reports/review-whole-probe-restart.mjs` gives a holder's height of 15 and a working „Restart” with 15 berries after `progressLost`, and 17 and a refused „Restart” after a spent resurrection. It was run as `node ../probe.mjs` from the worktree of the head, standing one directory above it; its imports start with `./head/`.
   - Assertion that would close it: two ranks bought, a list „Zabierz” of 16 or more pieces with „Czekaj na komplet”, 15 pieces in the chest, a map run ended by a death that took everything; „Restart” starts a new map run with 15 pieces.

