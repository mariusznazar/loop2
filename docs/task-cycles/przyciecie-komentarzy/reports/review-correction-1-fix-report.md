PASS 1f083e49f48fa058910d97d22777f10701c3eb39

# Review of the fix of correction 1

Range: `83e54e59c6f0de1c0edd2a6ce53f5dba2e744d00` .. `1f083e49f48fa058910d97d22777f10701c3eb39`, one commit, `src/browser/sim/game.ts` only, comments only. `git rev-parse HEAD` is `1f083e49`, the head given.

Counts: 0 blocking, 0 new Minor, 0 out of scope. Minor findings 4–11 of `review-correction-1-report.md` stay unfixed, as the dispatch gives; they block nothing.

## Remarks

- Remark 1 of `correction-1-remarks.md` (a fresh reviewer reads the decisions of the pattern files whole and checks the rewritten comments for a lost reason): **made** — the review in `review-correction-1-report.md` read them and found blocking findings 1–3, and this fix closes all three (below).
- Remarks 2–4: accepted by the human; nothing to make.

## Findings of `review-correction-1-findings.md`

1. **Fixed.** `game.ts:266-268` now says: "In the minute an attack resolves, where „Teraz” still reads the fight, it is the rule of the action that started in that minute." This matches the early return of `nextLine` (`run.lastCombat.result && run.lastCombat.resolveMinute === run.minute && current?.startMinute === run.minute` → `pickedLine(current)`), which comes after the return for an ended run or an active combat and before the forecast. It also matches D-335, third paragraph, word for word in its qualifier ("where „Teraz” still reads the fight").
2. **Fixed.** `game.ts:254-260` gives the contract of „Teraz” again: death, then completion with the text of the map, then the creature fought from the minute of an attack through the minute of its resolution, then the action under way. That is the order of `nowLine` (`src/browser/sim/now-next.ts:39-57`): `run.death`, `run.completion`, `activeCombat` or a `lastCombat` with a result that resolved in this minute, a wait where the activity is no rule, then the action. The reason is back too: "The game minutes left to an action run from the game minute of the map run to its end, so a paused map run reads as a running one at the same minute". It matches `minutesLeft: Math.max(0, current.endMinute - run.minute)`. "a wait names no rule and no minutes" matches `{ kind: "wait" }`. `nowLine`'s comment "as `nowAndNext` gives it" now leads to a comment that describes the row. D-147 stays next to the clause about the creature fought, which its second paragraph covers.
3. **Fixed.** `game.ts:777-784` has "the last settled death or first solving left" again (the first completion of a map returns a use, D-190, last paragraph), "more uses spent at its own moment than the new count" again, and "from `nowMs` on the game reckons the same uses from the copy as from the state (`resurrectionAt`), by the one clock of D-190" again. `resurrectionAt` exists (`game.ts:135`), and `withSaveTime` rewrites only `resurrectionUsesSpent` and `resurrectionNextReturnAtMs` from `usesAt(state.team, nowMs)`, the same reckoning, so the sentence says what the code does.

## New findings in the fix diff

none. The restored sentences are the words of the base comments, plus D-335's own qualifier; each was checked against the code above. The comment of `nowAndNext` is long again, but its first paragraph is the contract of a row that `nowLine` refers to and that no name or type gives, and it carries one reason, so it stays within the rule `### Comments` (`guidelines/coding.md:312-326`).

## Declined to judge

none

## Checks run

- `node .runs/review-correction-1-fix/tokens.cjs 90de073b 1f083e49 <12 files>` → exit 0, `SAME` for all twelve: `src/browser/sim/game.ts`, `src/browser/sim/saved-game.ts`, `balance/engine.mjs`, `src/browser/view/account-card.tsx`, `src/server/account-policy.ts`, `src/server/database.ts`, `src/browser/styles.css`, `src/browser/sim/run.ts`, `src/browser/sim/types.ts`, `src/browser/view/game-view.ts`, `src/browser/view/maps-screen.tsx`, `src/browser/view/program-editor.ts`. The script parses each file at both commits with TypeScript 6.0.2, prints it back without comments and compares the prints (for CSS it removes the comments and whitespace). Code outside comments is identical to the base.
- Positive control: the same script on `game.ts` from an older commit that changed code, against `90de073b` → exit 1, `DIFF`.
- `npx prettier --check src/browser/sim/game.ts` → exit 0.
- `git diff 83e54e59 1f083e49` read whole: one file, comment lines only.
- Not run: the test suite, which is the cycle's own run before the request (the code is unchanged, per the check above), and `foundation_check.py`, which the author reports as 0 errors and which this change of comments cannot affect.

## Reaches beyond the dispatch

- `src/browser/sim/now-next.ts:38-57` and `game.ts:135`, `game.ts:270-305`, `game.ts:786-802` — to check the restored words against the code.

## Working copies

- `.runs/review-correction-1-fix/` held `tokens.cjs`; removed after the report was written.

## Unread material

none — the fix report, the findings file, the remarks and the diff were read whole. D-335 and D-190 were not read again in this review; I read them in the review of correction 1 (D-335 through its Rationale up to the sentence on the stopped game minute, D-190 its four paragraphs), and the sentences checked here lie in those parts.

## Searches not found or unclear

none
