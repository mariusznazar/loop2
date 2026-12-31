# Fix of the findings of the review of the whole change

**Status:** done. All nine Minor findings are fixed, none contested.

Range: 2c3e5b097494a79c81e33198f699c186857fcf39..eff25be47, branch task/podpowiedzi-grupy-funkcje, not pushed.

## Commits

- 7ac7f6c42 fix: frame a step anew when a hint comes back (finding 9; also the "P-8" comment of tutorial-layer.tsx)
- 5bc3cced1 fix: keep the mark of the pick in a group header as wide as its words (finding 2)
- 29ab938b1 test: play courses in which every rule of the split and of the function acts (finding 1; also the plan ids in that test file)
- eff25be47 refactor: name the layout advice for all three hints, drop leftover branches and plan ids (findings 3 to 8)

## Files (added/deleted lines)

- src/browser/program-panel.css +5/-0
- src/browser/sim/data/hints.ts +2/-2
- src/browser/sim/program-advice.ts +1/-1
- src/browser/view/controls/react-tutorial-step.tsx +14/-14
- src/browser/view/program-advice-report.ts +5/-5
- src/browser/view/program-advice-words.ts +2/-2
- src/browser/view/tutorial-layer.tsx +3/-1
- src/browser/view/tutorial-moments.ts +0/-3
- src/browser/view/tutorial-shared.ts +7/-7
- src/browser/view/tutorial-tracker.ts +25/-20
- tests/sim/hints.test.mjs +2/-2
- tests/sim/program-advice.test.mjs +37/-10
- tests/view/program-advice-words.test.mjs +4/-4
- tests/view/program-panel-advice.test.mjs +3/-3
- tests/view/tutorial-layer.test.mjs +26/-0
- tests/view/tutorial-program-advice.test.mjs +1/-1
- tests/view/tutorial-shared-condition.test.mjs +9/-9

## Each finding

1. Fixed. The split test plays eight rules of which the first six fail part of the time and rules 7 (satietyBelow 99, Eksploruj) and 8 (Zawsze, Wędruj) both act. The function test plays three rules of its own that all act. Both assert first that the rules in question started, so a change of balance cannot bring the limit back unseen. A probe over the split test's rules, seeds 1000 and 2000, forest, 90 minutes: the right split gives the same course; a split with the two moved rules dropped, and one with them in reverse order, give another course. The probe was not run against the function test.
2. Fixed. `.rule-list-header .rule-list-title > .scan-mark { align-self: flex-start; }` in the phone block. Walk below.
3. Fixed. `fittingPlace` with its comment stands above the long comment, which now sits on `stepPlace`.
4. Fixed. The default of `stateMomentLasts` is gone. In `momentLasts` the default is replaced by the seven kinds the game state holds, returning false; they are not reached at run time, and TypeScript does not narrow them after the null check. A new kind without a case is now a compile error in both switches.
5. Fixed. No "P-n" and no "task point" of this change is left in the files the finding names, nor in tests/sim/hints.test.mjs:700, which this change also added (commit 801f7692e).
6. Fixed. The header of program-advice-words.test.mjs no longer speaks of a later slice.
7. Fixed. `LayoutReport`, `LayoutHeld`, `nextLayoutAdvice`, `memory.layout`, and the key `shared` of the tracker's report is now `layout`.
8. Fixed. "the transit" is "the map run".
9. Fixed. The layer drops `framedAt` once the drawing's key is another one or gone. New test in tutorial-layer.test.mjs: without the fix it failed with "it never stood since: expected [], got [\"discovery\"]" (17 pass, 1 fail, exit 1); with it 18 pass, exit 0.

## Walk of finding 2

The handoff asks for this walk; fix.md says a fix does not repeat the walk (WAY-406). I followed the handoff and kept it to what finding 2 alters. It was the reviewer's probe (reports/review-whole-probe-pick.test.mjs) with its screenshot paths moved to my directory: `npm run build` (exit 0), then `node --test <copy of the probe>` (2 pass), headless, phone layout, map run.

| Case | Expected | Seen |
|---|---|---|
| Pick animation playing, "grupa spełniona" in a header | pill as wide as its words, as in the base | 99x19 px, the base 99x19 px; screenshot inspected: pill under the count line |
| Header heights before and while playing | as the change had them | 75 before; 98 for headers with the pill, 75 for the others, as the review's finding describes (23 px growth) |
| Header height against its counts, long program name | unchanged | tests/browser/screen-layout.test.mjs passes |

Not walked: a pill of an unmet group (the same selector and element, another colour class), and a long unbroken group name during the animation (the name's own styles are not touched). The screenshot was not shown to anyone and is removed.

## Checks

On the tree that was then committed:

- `npx eslint <changed files without the CSS>` exit 0
- `npx prettier --check <changed files>` exit 0
- `npm run typecheck` exit 0
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors (also after the commits)
- Through the shared queue: `node --test --test-concurrency=2 tests/view/tutorial-*.test.mjs tests/view/program-*.test.mjs tests/view/camp-programs.test.mjs tests/view/page-programs.test.mjs tests/sim/program-advice.test.mjs tests/sim/hints.test.mjs` exit 0, 469 pass
- Through the shared queue: `node --test --test-concurrency=1 tests/browser/screen-layout.test.mjs tests/browser/tutorial-phone.test.mjs` exit 0, 33 pass
- Through the shared queue: `npm test -- tests/quality/test_function_and_file_size.py` exit 0

Earlier single runs: `npm test -- tests/sim/program-advice.test.mjs` exit 0, 15 pass; `npm test -- tests/view/tutorial-layer.test.mjs` exit 1 before the fix (above), then exit 0.

Not run: the full gate (CI on the request is the gate).

## Own-work check

The requirement most likely not met was that of finding 9, that the reset must not stop a step that does stand from counting as shown, since it changes state during a render. Checked by the whole tutorial-layer file and the tutorial view tests, which hold the count of a step that stood, of one that waited at a sheet and then stood, and of a path of steps: all pass.

## Reach beyond the findings' own words

- The comment in tests/sim/hints.test.mjs (finding 5 lists three other test files).
- The key of the tracker's report renamed with the names of finding 7, and the tests that send it.

## Working copies

`.runs/fix/` in the worktree held edit scripts, probes, logs and two screenshots; it is removed. No worktree or clone was made. What shows finding 2 is the reviewer's probe, already in reports/.

**Other places that state what changed:** searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -nU` for the old names, "P-8/9/11", "task point", "the transit", "later slice", and for `scan-mark`, `framedAt`, `stepPlace` in Markdown and code. No other place states the old thing. foundations/decisions.md names `stepPlace` as the origin of a decision, which still holds.

**Defects left uncorrected:** none found. Left as they were: the file name tutorial-shared.ts (finding 7 names the identifiers, not the file, though the file too says "shared" for three kinds of advice); older references to a task's points in tests/sim/repertoire.test.mjs and tests/sim/tree-entry.test.mjs, which this change did not add.

**Unread material:** reports/review-whole-report.md and the slice reports (the handoff does not name them).

**Searches not found or unclear:** none.

## Choices

| Choice | Rejected way | Cost if wrong |
|---|---|---|
| `align-self` on the pill alone | `align-items: flex-start` on the title, as the finding suggests: it would also let the name and the count line take the width of their words, and a long unbroken name could then run past the header (not tried) | one CSS rule to move |
| Seven listed kinds in `momentLasts` | narrowing types or restructuring so that the tracker calls `stateMomentLasts` last: a larger change for a Minor finding | seven lines of unreachable labels |
| Reset of `framedAt` in render | reset in an effect: it runs after the commit that already reads the stale value | one line |
