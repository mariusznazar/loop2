PASS 4fef4e5765d35fcfb8a73b8a9f6e3dedbf839fe7

# Review of the fix of Slice 17

Range: `a1d1e44e..4fef4e57` (one commit, `4fef4e57`). `git rev-parse HEAD` in the worktree gives `4fef4e5765d35fcfb8a73b8a9f6e3dedbf839fe7`, the head given. Files: `src/browser/view/game-saver.ts` (+6), `tests/view/game-saver.test.mjs` (+45/-1). Bound by the findings file `reports/slice-17-fix-findings.md` (I-1 alone). As the dispatch asks, I judge only whether the saver's side of I-1 is closed. The plan's amended Slices 18 and 19 carry the pending mark through `keep()` and the page.

## Findings of the findings file

**I-1 — fixed (on the saver's side).**
- `GameSaver` now has `marked(): boolean` (`game-saver.ts:109-113`, returned at `:313` as `marked: () => marked`). It reads the same variable that decides whether a request carries the mark (`:120`, `:173`). So the page reads the saver's rule itself, not a second copy of it.
- `marked` is cleared only in the `saved` branch. A halt as `signed-out`, `conflict` or `outdated` leaves it as it was. So a saver halted as `signed-out` before any stored save reports the mark still pending, which is the state the kept game needs to carry.
- The doc comment states the contract: true until a request is answered `saved`, also after a halt that took no stored save.
- `state-store.ts` `keep()` is called in `expire` (`app.ts:261-266`) before the game is disposed, so the value read is the one at the halt.
- Evidence:
  - New case "the mark stays pending after a save answered no session before any stored save, and a stored save ends it". I ran the mutation `if (kind === "signed-out") marked = false;` in `halt`: the case fails (exit 1, 30 pass, 1 fail). With an accessor that returns a constant, one of its two halves fails, by reading.
  - The head: exit 0, 31 of 31 pass.
- What remains for I-1 lies outside this range, in the amended Slices 18 and 19: `keep()` must carry `marked()`, and the page must build a game from a kept state with `afterRefusedLoad` while the mark is pending, with the page-level case "refused load, 401 before a stored save, sign-in, save carries the mark". The reviews of those slices must check this. It is not a finding here.

## The fix diff, inspected

- I found no new defect in the code. The accessor has no effect on sending and throws on no value. `dispose()` does not change it, which does no harm, because `keep()` runs before dispose.
- Minor m-1 of my earlier review (no case for the mark staying after a refusal as too large) was also closed. The new case "a save refused as too large keeps the mark until a save is answered saved" catches the mutation `marked = false;` in the `too-large` branch (exit 1, 30 pass, 1 fail), which survived on `a1d1e44e`.
- The fix also took the Minor m-2 of my earlier review: it added D-206 lines and shortened the D-204 quote in case 4.

### Critical

none

### Important

none

### Minor

**n-1. The new D-206 `decision:` lines quote the whole sentence, though the saver's cases hold only its first part.** `tests/view/game-saver.test.mjs:706, 732, 757, 773, 794`. The quote runs on to "whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game." The saver cannot break which load was refused (the page decides that, in Slice 19) or how the server tells the save apart (Slice 15). This is the same over-claim m-2 named for case 4's D-204 quote, now repeated with D-206.
- The foundation check accepts a quote that starts a sentence and ends before its end, as the D-204 lines show. So the lines could stop after "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit".
- It blocks nothing: the cases do hold the sentence's first part, and the check passes.

## Declined to judge

- The wiring of `marked()` into `keep()` (`state-store.ts`) and into the game the page builds from a kept state (`app.ts`): this belongs to the amended Slices 18 and 19 and is outside this range, as the dispatch bounds it.

## Checks run

- `npm test -- tests/view/game-saver.test.mjs`, in a worktree of `4fef4e57` under `.runs/review-slice-17/wt`, started about 09:10: exit 0, tests 31, pass 31, fail 0.
- Mutation, `if (kind === "signed-out") marked = false;` in `halt`: same command, exit 1, 30 pass, 1 fail ("the mark stays pending after a save answered no session…"). Caught. Restored with `git checkout`.
- Mutation, `marked = false;` in the `too-large` branch of `answered`: same command, exit 1, 30 pass, 1 fail ("a save refused as too large keeps the mark…"). Caught. Restored.
- `npx eslint src/browser/view/game-saver.ts tests/view/game-saver.test.mjs`: exit 0.
- `npx prettier --check` on the same two files: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: OK, exit 0.
- `python -B .the-way/elements/common/foundation_check.py`, from the reviewed worktree's root (`.the-way` at the pinned `fad4c659…`): exit 0, "0 errors". The reviewed worktree stayed clean.
- Not run: the full gate (held back by the handoff); a page-level case of I-1 (Slices 18 and 19 are not written on this head).
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/fix.md` whole: the method of a fix review.
- `src/browser/view/app.ts:261-266` and `src/browser/view/state-store.ts:224-230`, from my first review: to confirm that `keep()` runs before the game is disposed, so `marked()` is read at the halt.

## Working copies

- A worktree of `4fef4e57` at `.runs/review-slice-17/wt`, with a junction `node_modules` pointing to the reviewed worktree's `node_modules`. The junction was removed with `rmdir`, and the target was checked as intact. The worktree was removed with `git worktree remove --force`, and `.runs/review-slice-17` was removed. Nothing remains.

## Unread material

- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md`, the amended Slices 18 and 19: not read. The dispatch gives their content in one sentence and bounds this review to the saver's side.
- `guidelines/styleguide-browser-view.md`: not read whole, as in my first review (headings and a search only). The fix changes no screen.

## Searches not found or unclear

none
