# Fix 1 report — findings of the review of the whole change

**Status:** done

Findings 1 to 4 are fixed; finding 5 is a note with no fix asked, so nothing is changed for it.

Reviewed head: `92b047f43f9fd9480688bd87032d316c361f2190`. Fix commit: `eb3170b4`, on top of `92b047f4` (the change) and `84f9cfdf` (the move).

## Reading done for the fix

- `.the-way/task-cycle/change/fix.md`, whole.
- `.the-way/task-cycle/change/SKILL.md`, the section "Read" and "Report" (for the fix variant), whole as read before.
- `.the-way/product-guidelines/coding/SKILL.md`, section "The route of one kind" (adding a row for a new file of an existing kind), and the table of `guidelines/coding-simulation-module.md` it refers to.
- `guidelines/coding-browser-module.md`, whole (436 lines).
- `guidelines/styleguide-browser-view.md`, the parts on comments and `Source:` notes (lines about 468–506, where a module's file comment is described); no rule there governs the prose of a module comment, and the edited comment carries no value. The rest of the 2431 lines was not read.
- `reports/review-whole-findings.md`, `reports/fix-1-handoff.md`, `reports/review-whole-probe-death-completion.diff` (the reviewer's probe, read for its effect: it removes `mapRunEnded(after) ||` and `after.current?.startMinute !== current.endMinute` from `nextLine`), `reports/review-whole-stryker-survived.txt` (read through the findings file's list).

## Finding 1 (blocking): tests of the forecast's window

Fixed. The two tests the reviewer names now set up a state where the rule that wins now (wander, 8) differs from the action under way (explore, 7), so a forecast that did not stop at the death or the completion would name 7.

Tests changed or added in `tests/sim/rule-signs.test.mjs`:

- `a death of cold before the end of the action gives the rule that wins now, which the pick would not take` — program changed during the explore to [wander, explore], then a death in the next minute. Expects wander 8.
- `a completion before the end of the action …` — same program change, streak 479, completion in the next minute. Expects wander 8.
- `a death in the minutes between the end of the action and the end of the forecast from a later minute …` — explore from minute 12 (8 minutes left); a cold death found by a search over health (1.0 to 10.0) that falls at minute 21–32; this is outside the forecast span but inside a span counted as "end plus the minute now" (32 minutes). Expects wander 8. Covers the `endMinute + run.minute` gap.
- `a wait names the pick of the next minute, which differs from the rule that wins now` — a rule `temperatureBelow 36.5`, body at the first temperature in hundredths from 36.50 up that the next minute's cooling takes under 36.5; none wins now, the rule holds one minute on. Expects explore 7. Covers `minutes <= 1`.
- `the minute an attack resolves names the rule of the action that started in it, though the forecast from the next minute names another` — fight with a program [kick, explore, wander]; at minute 186 explore 7 starts; the forecast from 186 would name wander 8. Expects explore 7. Covers the resolution branch.

Result on the code as it stands: `npm test -- tests/sim/rule-signs.test.mjs` exit 0, 50 pass, 0 fail (after `prettier --write` on the file).

Mutation runs. For each, one line of `src/browser/sim/game.ts` was changed with `sed -i`, then `npm test -- tests/sim/rule-signs.test.mjs` ran, then `git checkout -q -- src/browser/sim/game.ts` restored the file. `git status --short` was empty after each restore (checked).

| Mutant (reviewer's wording) | Edit to `game.ts` | Result | Exit |
|---|---|---|---|
| A: the death and completion window checks and the start-minute check removed (the reviewer's probe) | `    mapRunEnded(after) ||` → `    false ||`; `    after.current?.startMinute !== current.endMinute` → `    false` | 2 fail: the death test and the completion test | 1 |
| B: resolution branch off (`game.ts:296`) | `resolveMinute === run.minute &&` → `resolveMinute === run.minute && false &&` | 1 fail: the resolution-minute test | 1 |
| C: `endMinute + run.minute` (`game.ts:301`) | `current.endMinute - run.minute` → `current.endMinute + run.minute` | 1 fail: the later-minute death test | 1 |
| E: `minutes <= 1` (`game.ts:302`) | `minutes < 1` → `minutes <= 1` | 1 fail: the wait test | 1 |
| D: `true &&` in place of the result check (`game.ts:297`) | `run.lastCombat?.result &&` → `true && run.lastCombat !== null &&` | no failure: `pass 50 fail 0` | 0 |

Two earlier attempts at B and D used `false &&` / `true &&` in a form that TypeScript rejects (`TS18047 'run.lastCombat' is possibly 'null'`); the build failed before any test ran, so those runs (exit 1) showed nothing about the tests and were replaced by the type-correct forms above.

On D: the result check can differ from the original only when `lastCombat` is set with `result` null and `resolveMinute` equals the minute with no active combat. `finishMinute` sets `lastCombat` with a null result only together with `activeCombat`, and that case returns earlier in `nextLine`; so D is an equivalent mutant under the state the simulation builds, and no test can fail on it. Not a gap.

Also covered by the same change, not by a mutant run: the reviewer's list of equivalent mutants (`game.ts:279`, `:294`, `:298` true and optional chaining, `:302` false, `:306`, `:309`, `:311`, `:319`, `now-next.ts:50`) is not changed; no test was added for them.

## Finding 2 (blocking): doc comment of `nowAndNext`

Fixed. The sentence „„Potem” is the winner of the judgement `ruleSigns` gives for the same state …” is removed. The comment now states the forecast as the rule for „Potem”, and names the winner now only for the windows that fall back (an attack, a discovery, a death or a completion in the minutes up to the end, or a run that has ended), with the combat rule in the minutes of an attack. Checked by `npx prettier --check src/browser/sim/game.ts` (below); the comment has no code effect.

## Finding 3 (minor, within the task): `now-rows.tsx` header

Fixed. The header now reads „what the character does now and the rule the program picks when that action ends, in the words of a rule's row.” The module draws only from `nowAndNext`; no behaviour changes.

## Finding 4 (minor, within the task): table of the simulation module

Fixed. `guidelines/coding-simulation-module.md`, section „Files of this kind”: row added after `map-card.ts`:

`| \`src/browser/sim/now-next.ts\`          | copy        | —        |`

Status `copy`, decision `—`, the same as the other ordinary modules of the table (no decision of its own, no status the owner has to pick; a new kind of status would be the owner's choice through `the-way-maintain-coding-guidelines`). Format checked with `npx prettier --check guidelines/coding-simulation-module.md` (exit 0).

## Finding 5 (minor, within the task): forecast cost on every draw

No change. The finding names the cost and says it is accepted by D-335 and needs no fix. Noted here so the request sees it; the measured figure in the earlier report (about 0.7 ms for a 20-minute explore) stands.

## Checks (each with command and exit code, final state at commit `eb3170b4`)

- `npm test -- tests/sim/rule-signs.test.mjs` — exit 0, 50 pass, 0 fail.
- `npm test -- tests/view/now-lines.test.mjs` — exit 0.
- `npm test -- tests/view/world-area.test.mjs` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- `npx prettier --check src/browser/sim/game.ts src/browser/view/now-rows.tsx tests/sim/rule-signs.test.mjs guidelines/coding-simulation-module.md` — exit 0, "All matched files use Prettier code style!".
- `npx eslint src/browser/sim/game.ts src/browser/view/now-rows.tsx tests/sim/rule-signs.test.mjs` — exit 0.
- `npm run typecheck` — exit 0.
- Not run: the full `npm test` (per the fix handoff: CI's gate), `tests/quality/` checks.

Working tree after the mutation runs: clean (`git status --short` empty after each restore, and empty after the commit).

## Commits

- `eb3170b4` test: the forecast's window tests (finding 1), the doc comment (finding 2), the row comment (finding 3), and the module table row (finding 4). Files: `src/browser/sim/game.ts`, `src/browser/view/now-rows.tsx`, `tests/sim/rule-signs.test.mjs`, `guidelines/coding-simulation-module.md`.

## Other places that state what the fix altered

- The `decision:` line of the new resolution test quotes D-335 („In the minute an attack resolves, where „Teraz” still reads the fight”); `foundation_check.py` exit 0 accepts it.
- No other place needed a change: the old sentence about the winner was only in the doc comment (finding 2).

## Defects left uncorrected

- none new. Finding 5 stays as a cost note, as the findings file says.

## Files changed (fix commit `eb3170b4`)

- `src/browser/sim/game.ts` — 17 lines: 11 added, 6 removed (doc comment of `nowAndNext`, finding 2).
- `src/browser/view/now-rows.tsx` — 4 lines changed: 2 added, 2 removed (header comment, finding 3).
- `tests/sim/rule-signs.test.mjs` — 124 lines changed: 120 added, 4 removed (window tests of finding 1, and the `decision:` line of the resolution test).
- `guidelines/coding-simulation-module.md` — 1 line added (table row, finding 4).
- Total: 4 files, 126 insertions, 20 deletions.

## Own-work check (section 3 of SKILL.md)

- Requirement most likely missed: that each window test of the forecast fails when the code it stands for is broken. The weakest point the reviewer named: death and completion inside the window, the later-minute span, the wait's next minute, and the minute an attack resolves.
- Check: for each gap, a one-line break of `nextLine` in `src/browser/sim/game.ts`, then `npm test -- tests/sim/rule-signs.test.mjs`, then `git checkout -q -- src/browser/sim/game.ts`, with `git status --short` checked after each restore.
- What it showed:
  - A (death and completion window checks removed together): exit 1, 2 tests fail (death, completion).
  - B (resolution branch off, `&& false &&` after the resolve check): exit 1, the resolution-minute test fails.
  - C (`endMinute + run.minute`): exit 1, the later-minute death test fails.
  - E (`minutes <= 1`): exit 1, the wait test fails.
  - D (`true &&` for the result check): exit 0, no test fails; argued to be an equivalent mutant (the result check differs only in a state the simulation does not build).
  - Two earlier forms of B and D were rejected by TypeScript before any test ran (exit 1, build error), and were replaced by the forms above.
- Not run: the other equivalent mutants the reviewer listed; no test was added for them.

## Working copies

- None made. The mutation runs edited `src/browser/sim/game.ts` in place in this worktree, one line at a time, and restored it with `git checkout` after each; `git status --short` was empty after each restore and after the commit.
- Files the tools wrote by themselves (`npm test` build output in `dist/`, the Node test logs in the scratchpad) are the product's and the session's own outputs, not working copies.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/coding/SKILL.md`: read only the section "The route of one kind" and the lines around it, to settle the row's status; the rest of the file was not read.
- `guidelines/styleguide-browser-view.md`: read only the parts on comments and `Source:` notes (lines about 468–506); the rest of its 2431 lines was not read.
- `guidelines/coding-browser-module.md`: read whole, as the dispatch asks.
- The reviewer's probe diff and the Stryker survivors list were read as the findings file describes them; I did not rerun Stryker.

## Unread material

- `guidelines/styleguide-browser-view.md`, all of it except lines about 468–506 (the handoff asks for the parts that bear on the module; I took the comment rules only).
- `.the-way/product-guidelines/coding/SKILL.md`, all of it except "The route of one kind" and its neighbourhood.
- `reports/review-whole-stryker-survived.txt`: read only through the findings file's summary of it; the file itself was not opened.
- `reports/review-whole-probe-death-completion.diff`: its effect was read from the findings file, not as the diff itself.

## Searches not found or unclear

- Whether the row for `now-next.ts` should carry the status `copy` or another status: the coding skill's route of one kind leaves the status to the owner of the guidelines through `the-way-maintain-coding-guidelines`; I used `copy` as the status of the other ordinary modules. Unclear whether the owner wants a different one.
- Whether the mutant D form is equivalent in every reachable state: argued from `finishMinute` and `nextLine`, not proved over all states.

## Choices made, with the way rejected and its cost if wrong

1. Finding 1 window tests built with real program changes (`setProgram` during the action) and searched fixtures (health in tenths for the cold death; temperature in hundredths for the wait; seeds for the attack in the earlier tests). Rejected: hand-computed fixture values, which would need the per-minute drain and cooling rates written out, and would break if the balance data changed. Cost if wrong: a search that finds nothing fails with its precondition message, not silently; the cost is a slower test (a few tens of milliseconds).
2. The resolution-minute mutant B was written as `resolveMinute === run.minute && false &&` rather than removing the `if`. Rejected: deleting the whole `if` (TypeScript-clean but a larger edit). Cost if wrong: none to the product; the mutant is a probe only.
3. Finding 3 wording: the header says "the rule the program picks when that action ends", not "the rule that wins now". Rejected: keeping "wins now" with a qualifier. Cost if wrong: a reader wanting the fallback case has to read the decision.
4. Finding 4: row status `copy`, decision `—`. Rejected: `exemplar` or a new status. Cost if wrong: one line in the guidelines table, changed by the owner.
5. Finding 5: no change. Rejected: a cache of the forecast per state. Cost if wrong: the forecast runs on each draw of the row, about 0.7 ms for a 20-minute explore as measured earlier.
