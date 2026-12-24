# Executor report — Slice 21: the older tests of the pick know the new content

**Status:** done

## Commit and files

- Commit `066221b5` on branch `task/galezie-nie-liczbowe` (base `d3cefdf4`), not pushed.
- Files changed (added / removed lines):
  - `tests/view/gear-editor.test.mjs` — +2 / −0
  - `tests/view/program-editor.test.mjs` — +15 / −1
  - `tests/view/rule-pick-view.test.mjs` — +11 / −1
  - `tests/view/rule-picks.test.mjs` — +11 / −1
  - `tests/view/spells-pick.test.mjs` — +7 / −3
  - Total: 5 files, 46 insertions, 6 deletions. No product code, no decision, no guideline changed.

## What the red tests were, on the base

Base run (`npm run build` exit 0, then the eight files): `node --test --test-concurrency=2 …` exit 1, 130 tests, 120 pass, 10 fail, in 6 files. Log: `.runs/executor-21-base-run.log`.

Failing on the base (all list holds, none a code fault):
- `gear-editor.test.mjs:202` — group „Żywność i walka” lacked „Rzuć” and „Kopnij w łapę”.
- `program-editor.test.mjs:840` — closed kind lists lacked `attackPossibleWithin`, `throwWeapon`, `kickPaw`, `summon`, `greatRenewal`, `dismantleCampfire` (campfire list).
- `program-editor.test.mjs:1131` — six groups lacked „Rozbierz — ognisko”, „Rzuć”, „Kopnij w łapę”, „Przywołaj (35 energii natury)”, „Wielka odnowa (30 energii natury)”.
- `program-editor.test.mjs:1205` — group „Inne” lacked „Napaść możliwa za mniej niż”.
- `rule-pick-view.test.mjs:247` — cells of „Inne” lacked „Napaść możliwa za mniej niż”.
- `rule-pick-view.test.mjs:476` — the same groups as at `program-editor.test.mjs:1131`.
- `rule-picks.test.mjs:58` — condition group „Inne” lacked `attackPossibleWithin`.
- `rule-picks.test.mjs:101` — „Ogień” lacked `dismantleCampfire`; „Żywność i walka” lacked `throwWeapon`, `kickPaw`; „Czary” lacked `summon`, `greatRenewal`.
- `spells-pick.test.mjs:82` — „Czary” lacked `summon`, `greatRenewal`; its title was updated.
- `spells-pick.test.mjs:103` — „Żywność i walka” lacked `throwWeapon`, `kickPaw`.

Each red value matches the data (`src/browser/sim/data/actions.ts`, `conditions.ts`) and the order of D-290 (`foundations/decisions.md:11704-11706`). No assertion was weakened: every change adds an expected entry or widens an expected list. The two `spells-pick` price assertions added for „Przywołaj” and „Wielka odnowa” take their expected labels from the task and D-290 wording, not from the code under test.

Files with no red test (`pressure-pick`, `repair-pick`, `suppressed-pick`) are unchanged.

## Checks

- `npm run build` — exit 0 (before the base run).
- Base run, eight files — exit 1: 130 tests, 120 pass, 10 fail (listed above).
- After the edits, same eight files — `node --test --test-concurrency=2 tests/view/rule-picks.test.mjs tests/view/pressure-pick.test.mjs tests/view/gear-editor.test.mjs tests/view/repair-pick.test.mjs tests/view/spells-pick.test.mjs tests/view/suppressed-pick.test.mjs tests/view/rule-pick-view.test.mjs tests/view/program-editor.test.mjs` — exit 0: 130 tests, 130 pass, 0 fail. Log: `.runs/executor-21/run2.log`.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- Not run: `npm test` and any whole-gate run (per the cycle's rules; CI on the request is the gate). `npm run typecheck` not run (no product code changed). No browser run.
- Memory: free physical memory was about 12.5 GB at the start of the slice and was checked before the build and the test runs.

## Own-work check (section 3)

- Requirement: the old tests hold the new places, prices and reasons by hand, with no assertion weakened, and no red shows a code fault.
- Check: the eight files re-run; the diff reviewed for removed assertion lines (only expected-list lines and one title changed, each replaced by a longer list).
- Result: 130/130 pass, and the diff is additions to expected lists plus two new price assertions. Each red value was a list entry the data already has in D-290 order; none showed a code fault.

## Mistake made during the slice, and its repair

I first applied the edits to the five test files through the main checkout path `tests/view/…` instead of the worktree path. The main checkout (`the main checkout`, branch `main`) was therefore modified, which it should not have been. I checked that its only changes were my hunks, reverted those five files there with `git checkout --` (the attempt to save them as a patch failed, so the edits were re-applied by hand), and confirmed the main checkout's `git status` is empty. The same edits were then re-applied in the worktree and produced the committed diff above. The main checkout was not otherwise touched.

## Walkthrough (walkthrough.md)

The slice changes tests only and alters no behaviour a user sees, so no walk applies.

## Reaches beyond the dispatch

- The commit message cites D-306 and D-363, which are named in the plan's *Foundation entries* row 22 but were not read whole by me. Their content was not used in any test edit. Unread: `foundations/decisions.md` entries D-306 and D-363.
- The "decision:" comment lines in the eight files were not changed. The quote in `spells-pick.test.mjs` (comment line 83, D-290 first sentence) still matches D-290 as written; the later D-290 sentence (line 11706) names „Przywołaj” and „Wielka odnowa”, so the comment was left as is.

## Working copies

None made. The logs under `.runs/` (`executor-21-build.log`, `executor-21-base-run.log`, `executor-21-run1.log`, and `executor-21/run2.log`, `executor-21/foundation.log`) are outputs of the checks, not working copies; they stay ignored under `.runs/`.

## Other places that state what changed

- Searched: the eight *Change* files for every list the new content touches (closed kind lists, the six action groups, the four condition groups, the „Czary” and combat cell lists, the „Inne” cell list, the „Żywność i walka” cell list).
- Changed: each of those lists in the eight files, and the header comment of `spells-pick.test.mjs` ("three cells" to "five cells").
- Named, not changed: none. Other test files (for example `tests/view/rule-editor.test.mjs`, `tests/view/branch-picks.test.mjs`) also mention some of these actions but are green and outside this slice's *Change*.

## Defects left uncorrected

None found in the product code by these tests.

## Unread material

- `.the-way/task-cycle/change/SKILL.md` and `slice.md` read whole.
- `guidelines/coding.md`, `guidelines/testing.md` (lines 1-154 and 284-592), `guidelines/coding-browser-module.md` read.
- `foundations/decisions.md:11702-11738` (D-290) read.
- Task passages were used as copied in the handoff; `task.md` itself not opened.
- D-306 and D-363 not read (see reaches above).

## Searches not found or unclear

- None.
