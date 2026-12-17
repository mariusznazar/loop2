# Fix report — correction 1, blocking findings 1–3

**Status:** done. Commit: see `git log -1` (message "docs: put back in the comments of nowAndNext and withSaveTime …"); one file, `src/browser/sim/game.ts`, comments only. Worktree clean.

## Fixed

1. `nowAndNext`: the case "In the minute an attack resolves, where „Teraz” still reads the fight, it is the rule of the action that started in that minute" is back (base wording, with D-335's qualifier), matching `nextLine` (`game.ts` early return through `pickedLine(current)`).
2. `nowAndNext`: the contract of „Teraz” is back in the base words: its precedence (death cause; completion with the text of the map; creature fought from the minute of an attack through the minute of its resolution; otherwise the action under way, D-147) and the reason "The game minutes left to an action run from the game minute of the map run to its end, so a paused map run reads as a running one at the same minute; a wait names no rule and no minutes". No decision holds that reason (the review's search, which I did not repeat), so the base words stay. `now-next.ts` is untouched; `nowLine` now points to a comment that describes „Teraz”. Dropped as a pure restatement: "and its minutes in all from its start to its end".
3. `withSaveTime`: "the one the last settled death or first solving left" restored; "than the new count" restored; the sentence "from `nowMs` on the game reckons the same uses from the copy as from the state (`resurrectionAt`), by the one clock of D-190" restored as the justification of the next sentence.

## Checks

- Code identical to base: `src/browser/sim/game.ts` through the TypeScript emitter with comments removed, compared with 90de073b → SAME.
- `npx prettier --check src/browser/sim/game.ts` → exit 0. `python -B .the-way/elements/common/foundation_check.py` → 0 errors.
- Not run: the full gate; Minor findings 4–11 were not touched, as the handoff says.

## Defects left uncorrected

Minor findings 4–11 of `review-correction-1-report.md` (go to the request's list, as the handoff gives). No other defect met.

## Unread material

`correction-1-remarks.md` read in its first 3 000 characters (the part on the fix); D-335 and D-190 not read again (the findings quote them); `src/browser/sim/now-next.ts` not opened (not changed).

## Searches not found or unclear

none.

## Other places that state what changed

none — the restored sentences are comments of one function each.

## Working copies

`.runs/author/` removed.
