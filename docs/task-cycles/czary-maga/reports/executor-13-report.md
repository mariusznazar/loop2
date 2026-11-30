# Executor report — slice 13 of `czary-maga`: the tests of the program editor name the spells in their groups

## Status

**done**

Both cases the slice names pass, and the whole file passes (exit 0). The case at line 820, „every program the editor builds passes setProgram, before sending and during a run”, was a plan/code mismatch: the plan named no slice for it. The orchestrator resolved it by assigning it to this slice (its owner now slice 13), and I edited it by its instruction in its own commit (see Commits and Concerns).

## Commits

- `9edbc747` — `test: :white_check_mark: the actions of the pick stand in six named groups: ...` (author address as in the earlier commits of the branch, `mariusznn@gmail.com`)
- `0c302d73` — `test: :white_check_mark: the setProgram case of the program editor pins the six spells among the kinds of action…` (the line-820 case, its own commit; 13 insertions, 2 deletions)

Base: `00cf9268d312294f9bd49163f7da4668093d2f19`. Pinned `.the-way`: `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`, as the worktree's `git -C .the-way rev-parse HEAD` shows.

## Files changed

- `tests/view/program-editor.test.mjs`: 12 insertions, 1 deletion (13 lines in the diff, 1 line of the case's title changed „five” to „six”).

What changed, and only that:

1. Title of the case at line 1109: „five named groups” → „six named groups”.
2. Group „Żywność i walka”: after „Odskocz” and before „Ucisk” the three spells, in the order D-290 gives them, with the prices the data holds: „Iskra (10 energii natury)”, „Podmuch (20 energii natury)”, „Zawierucha (30 energii natury)”. „Załóż” still ends the group.
3. A new sixth group „Czary” last, after „Wytwarzanie”: „Otul (25 energii natury)”, „Wyczuj (10 energii natury)”, „Odnów (15 energii natury)”.

The prices match the data as slice 11 and `tests/view/spells-pick.test.mjs` (lines 94–96, 122–124) state them; I did not change code.

Cause of the change, for the rule „changing an existing test” in `guidelines/testing.md`: the requirement, D-290 (`foundations/decisions.md:10294-10329`), which names six groups and the spells, and D-363 (`foundations/decisions.md:10642-10658`), which gives the price in brackets. The assertions about anything else are unchanged.

The case at line 1725–1766 (the group „Żywność i walka” near line 1747) needed no edit: it reads the group of „Kopnij”, which stays in „Żywność i walka” under D-290, and it passes on the base and after the change.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Build | `npm run build` | 0 | ok (log `.runs/executor-13/executor-13-build.log`) |
| Failing run on the base, before my edit | `node scripts/test-node-file.mjs tests/view/program-editor.test.mjs` | 1 | pass 62, fail 2: line 1109 case (the group list lacked the spells and „Czary”) and line 820 case (see Concerns). Log `.runs/executor-13/executor-13-base-run.log` |
| After my first commit | `node scripts/test-node-file.mjs tests/view/program-editor.test.mjs` | 1 | pass 63, fail 1: only line 820 case. Log `.runs/executor-13/executor-13-after-run.log` |
| After the line-820 commit | `node scripts/test-node-file.mjs tests/view/program-editor.test.mjs` | 0 | pass 64, fail 0. Log `.runs/executor-13/executor-13-final-run.log` |
| Foundation check, final | `python -B .the-way/elements/common/foundation_check.py` | 0 | „0 errors”. Log `.runs/executor-13/executor-13-fc2.log` |
| Prettier, final | `npx prettier --check tests/view/program-editor.test.mjs` | 0 | ok |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | „0 errors”. Log `.runs/executor-13/executor-13-fc.log` |
| Style (extra, coding guideline) | `npx prettier --check tests/view/program-editor.test.mjs` | 0 | ok |
| Lint (extra) | `npx eslint tests/view/program-editor.test.mjs` | 0 | ok |
| Whitespace | `git diff --check` | 0 | ok |

Not run: the product's full gate (`npm test`), by the handoff's rule. The foundation check and the single file are the checks the slice names.

Failing-test table for this file on the base (the measure the handoff asks for, by `slice.md`):

- line 1109, „the actions of the pick stand in five named groups…”: fails on the base, passes after my change. Fault of this slice, as the plan's Goal says.
- line 820, „every program the editor builds passes setProgram, before sending and during a run”: fails on the base; passes after the second commit (exit 0). Assigned to this slice by the orchestrator; see Concerns.

## Own-work check

Requirement I judged weakest: the spells of combat stand in „Żywność i walka” after „Odskocz” and before „Ucisk”, in the order Iskra, Podmuch, Zawierucha, and „Czary” is the sixth group after „Wytwarzanie” (D-290, row 16 of the plan).

Check: the first case compares the whole list of groups and their labels with `deepEqual`, so a swap of two spells, a spell after „Ucisk”, a missing price in brackets, or „Czary” placed before „Wytwarzanie” each makes it fail. I ran it after the edit: the case passes, and the line-1109 failure on the base showed the group list differing exactly as expected. I did not run a deliberate mutation of the view code; the check is the assertion itself.

## Walk of walkthrough.md

This change alters no behaviour a user sees: it edits only one test file's expected values. `ui_check.md` does not apply for the same reason. I did not read `walkthrough.md` or `ui_check.md`.

## Reaches beyond the handoff

- I made the edit before reading `guidelines/testing.md` and `guidelines/coding.md`, which the handoff lists and which I should have read first; I read both afterwards and found nothing that the edit breaks (the test file is prettier-clean and eslint-clean, and the change to an existing test has its cause named above).
- Ran `npm run build` in the worktree, which uses the junction `node_modules` the handoff names.

## Working copies

- No worktree or clone was made. The check outputs are in `.runs/executor-13/` (five logs listed above); that directory is the agent's own and git ignores it. They are not working copies to remove.

## Unread material

- `guidelines/styleguide-browser-view.md` (2213 lines): not read whole. The change edits only a test file and no browser-view product file, so I judged the styleguide's rules on screens not to bear on it.
- `guidelines/testing.md`: not read whole. I read its lines 1–150 directly, then the rest from the tool's saved output (`a path in the author's home directory`), whose lines 60–259 cover the rest of the trust-boundaries table and the sections to „Recipes”. Not read: the file's lines 150–208 (the start of the trust-boundaries section, beyond a 2 KB preview) and lines 409–509 (the section „Not tested on purpose” and the end). The rules of changing a test and the unit-test recipe were read.
- `guidelines/coding.md`: read whole.
- `foundations/decisions.md:10193-10223` and `10536-10552`: the plan's older ranges, not read. The dispatch's current ranges (D-290 at 10294–10329, D-363 at 10642–10658) were read whole.
- `.runs/task-cycles/czary-maga/spec.md` and `plan.md`: not read; the handoff's quoted section of the plan (slice 13) and the passages it carries were enough for the change. I did not read `cycle.md` or other agents' files, by the handoff's rule.
- `tests/view/spells-pick.test.mjs`: read in its head (lines 1–30) and by its expected labels for prices, not whole. The handoff asks to read it as it stands; its label expectations at lines 94–96 and 122–124 are the ones I relied on.

## Searches not found or unclear

- The plan's *Checks* for slice 13 say the file is „passing after”; the file does not pass after, because of the line-820 case (see Concerns). Unclear whether the plan meant the file or the two named cases.
- Search for a plan slice that repairs the line-820 case: `grep` of `.runs/task-cycles/czary-maga/plan.md` for „every program the editor” and for `program-editor.test` found only the slice 13 section. Slice 1's list of left-failing tests does not name it either.

## Choices

- Changed the title of the case „five” → „six”: the title states the count the case asserts; the alternative was leaving a title that contradicts the assertion. Cost if wrong: none for behaviour; a reviewer may prefer the old title.
- Gave the spells' labels with their prices from slice 11's data (the labels already rendered in the failing run), rather than writing prices from memory: each price is the one `tests/view/spells-pick.test.mjs` and the data already give.

No changed invariant test; no adaptation of a plan section.

## Concerns

1. **Plan/code mismatch, resolved by the orchestrator (owner now slice 13).** The case below was first written up as an unnamed failure; the orchestrator's answer is that it is this slice's, since it sits in this slice's *Change* file and the cause lies in the requirement (rows 1 and 16 of the plan). The edit is in commit `0c302d73`:
   - the pinned list gains `spark`, `gust`, `gale` after `dodge` and `wrap`, `sense`, `renew` after `repair`, in the order `ACTIONS` gives in the data;
   - the builder gives `renew` the item it targets (the branch of `craft` and `tend`, over `ITEMS_LISTED`) and `sense` a resource (the branch of `walkTo`, `gather` and `patrol`), as slice 7's commit `ce44ab0c` gave `renew` the club and `sense` the moss in the closed-lists test.
   The case passes with the list change alone; the builder change makes the spells' targets part of what it builds. No other assertion changed.
   What the case pins: the list of kinds of `ACTIONS` (`Object.keys(ACTIONS)`) from before slice 1, so the six spells were missing and the case failed on the base as well. The plan named no slice for it (plan line 47 lists the left-failing tests of slice 1 without it; slice 13's Goal does not name it), which is why I first reported it and did not edit it under the handoff's rule.
2. The file's *Checks* promise „passing after” is met now for the whole file.

## Problems observed

- None in the code or the data. The prices and order in the tests match the data and D-290.
