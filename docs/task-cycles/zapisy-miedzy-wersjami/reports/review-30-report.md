PASS 36d0160f06002193bc8e3112961a3334349fa3bb

# Review of slice 30 — the page's act of a restore

Range `787ff920..36d0160f`. No blocking finding. Three Minor findings, none out of scope.

The order of the three requests holds: the present game is saved and held still, the fetch follows only a `saved` answer, and the restored game is built at the revision of that save with the mark and saved at once. Every path that gives no game goes through `keepPresentGame` and builds nothing. No path I traced loses either game.

## Findings

### Minor

1. **The test lacks two of the `decision:` lines the slice names.** `tests/view/page-restore.test.mjs:206-210` (and the other two cases). The slice says the test carries `decision:` lines of *Foundation entries* rows 1, 17, 22 and 29, that is D-04, D-399, D-441 and D-544. The file carries D-544, D-204, D-207 and D-04; D-399 and D-441 have no line. The behaviour is asserted (the mark, the new moment), and `tests/account-storage.test.mjs` and `tests/view/judging-cache-page.test.mjs` already quote those entries, so nothing goes unguarded: what is missing is the link from the restore's case to the two entries. The executor's report does not mention the omission.
2. **The app's wiring of the restore is driven by no test.** `src/browser/view/app.ts:238` (`onRestore: () => restoreGame(page)`) and `app.ts:503` (`startFrom` among the page calls). The test calls `restoreGame` itself with its own `showGame` (`page-restore.test.mjs:109`). The executor declares it; it closes only when Slice 31 gives a control and presses it through `startApp`.
3. **No case takes the game off the page while the fetch waits.** `src/browser/view/page-swap-acts.ts:220` (`if (page.places.gameOf(view) === null) return;`). Without that guard a late answer would build the restored game over whatever the page shows then. I found no case that would go red without it (by reading; I did not mutate this line). Broader coverage only: I found no act of the player that removes the game during this wait.

## Checked without a finding

- **Trust boundary, the previous save as a crafted document.** The client takes exactly `{previous: null | {version, game}}`; any other answer is a failed fetch. A probe of `openedSave` with versions 23, current + 1, `Number.MAX_SAFE_INTEGER` and the text `"25"` gave `discarded`; a current document with an empty game, a `__proto__` key, a 200 000-deep object and wrong field kinds gave `carried` with `shape` (the rescue of D-206, the same as at a load); nothing threw and no prototype was polluted. An error of the code is an outcome, and the case for it passes.
- **Privilege.** `onReset` and `onRestore` are given under one condition from `mayRestoreAndStartAnew`; the page-level flag cases of `previous-save.test.mjs` still hold it. A 403 `previous-save-forbidden` at the fetch has its own sentence.
- **Removed checks in `previous-save.test.mjs`.** The cases of the view's flag went with the option, as the slice's Goal gives; the page-level cases at lines 163 and 453 keep the D-400 quotation.
- **Focus.** With the `focusIfLost` call removed, one case of `page-restore.test.mjs` and one of `page-reset-scope.test.mjs` fail, so both assertions test it. The target, the screen's container, is what the slice allows and what "Focus does not fall to the page" describes (`focusVisible: false` unless the holder showed its ring).
- **`withMadeMoment` in `sim/game.ts`** (outside *Change*): a simulation function setting the moment, as D-04 gives; the view writes no state itself. Reasonable.
- **Foundation.** The `decision:` quotations of the new test match D-544, D-204, D-207 and D-04. The change writes no foundation entry and no invariant test.
- **Guidelines.** Size rule passes; the new module imports nothing of `app.ts`; no new token, stylesheet or control. The exact sentences asserted by the test are the executor's words (D-544 fixes none), but telling which failure it was needs them.
- **Walk.** The report's judgement agrees with the change: the focus after a reset is the only thing a user can see now; the restore has no control. The unchecked cases carry reasons.

## Mutation testing

`simulation` changed, so I ran StrykerJS on `src/browser/sim/game.ts:584-592`: 3 mutants, 3 survived (5 min 36 s). Its run holds only `tests/sim/`.

- `return {}` for the spread: equivalent for the gate as a whole, since `page-restore.test.mjs` reads the restored game and its moment; no new assertion needed.
- the two mutants of the `requireSafeMoment` call (the name string among them): behaviour not worth fixing in a test; the one caller passes `Date.now()`.

## Declined to judge

- A restore confirmed while a logout's request is in the state `ending`: `holdPresentGame` lets it through as it does the reset, and was made by an earlier slice.
- The reset control shows as waiting during a restore, and the focus after a failed restore: no control of a restore exists before Slice 31.
- „od zera” in sentences and comments against the control „Zacznij od nowa”: older wording, outside this slice.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/page-restore.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/view/previous-save.test.mjs` | 22 pass, 0 fail |
| `npm test -- tests/view/page-reset-scope.test.mjs` | exit 0, 5 pass |
| `npm test -- tests/view/judging-cache-page.test.mjs` | exit 0, 6 pass |
| `npm run typecheck` | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1; no line names a file of this slice |
| mutation by hand: `focusIfLost` call removed, in a copy of the head | one failure in each of the two focus tests |
| StrykerJS on the changed lines, in the same copy | 3 survived, classified above |
| probe of `openedSave` with crafted documents, in the same copy | as above |

Not run: the whole gate and `progression` (the handoff excludes them); a browser walk (no control of a restore). No check ran longer than 15 minutes.

## Reach beyond the dispatch

- The executor's report's subjects: `account-api.ts` (the client's answers), `opened-save.ts`, `previous-save-access.ts`, `state-store.ts`, `game-saver.ts`, `page-places.ts`, `page-game-acts.ts`, `programs-reset.ts`, `screen-registry.ts`, `saved-game-controls.tsx` — code the act calls or draws through.
- D-402 — it stands between the named ranges and gives the reset the act shares its first step with.

## Working copies

`.runs/review-30/` in the task's worktree: a detached worktree `wt` with a junction `node_modules` to the task worktree's, and `probe.mjs`. The junction was removed first (the target's packages stayed), then the worktree (`git worktree remove --force`, `git worktree prune`), then the directory. Nothing remains. The reviewed worktree's status is clean; its ignored `dist/` was rebuilt by the test runs. No server or browser was started.

**Unread material:** none. The four guideline files, `src/browser/AGENTS.md`, the foundation entries of the handoff and its passages of the spec and task were read whole.

**Searches not found or unclear:** none.
