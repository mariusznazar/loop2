# Executor report — slice 1 retry — "Condition groups, condition targets and action questions in the data"

**Status:** done with concerns (the red-first run was not repeated, see Checks)

**Commit:** `45a858ba` on `task/edycja-reguly`, made by `git cherry-pick -n 89e9549a` (the failed first try, whose approach was sound, read whole as a diff and in its report), then the fix of two citation lines, committed by path with the first try's message.

## What I changed against the first try

Only `tests/sim/data.test.mjs`, two `decision:` lines, brought to the sentences D-290 now holds (`foundations/decisions.md:11008-11048`):
- line 697: `„Wyrzuć” stands in the group Zbieranie, after „Obchód”` became the beginning of the first sentence of D-290, up to `Zbieranie — „Zbierz”, „Obchód”, „Wyrzuć”` (the quotation must begin a sentence; the sentence says „Wyrzuć” follows „Obchód”).
- line 810: `The pick of the rule panel sets the actions in six named groups` became `The pick of an action sets the actions in six named groups`.
The other `decision: D-290` line the first try had written (four named groups of conditions) was already the full binding sentence.

Files (added/removed, as the first try's commit, plus the two lines): `src/browser/sim/action-targets.ts` 15/1, `src/browser/sim/data/actions.ts` 20/0, `src/browser/sim/data/conditions.ts` 47/0, `tests/sim/rule-pick-data.test.mjs` 97/0 (new), `tests/sim/data.test.mjs` about 25/20, `tests/sim/item-at-least.test.mjs` 2/0 (literal gets the new row fields `group` and `target`; in *Change* now).

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/rule-pick-data.test.mjs` | 0 | pass |
| `npm test -- tests/sim/data.test.mjs` | 0 | pass |
| `npm test -- tests/sim/actions.test.mjs` | 0 | pass |
| `npm test -- tests/sim/item-at-least.test.mjs` | 0 | pass |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | pass |
| `python -B .the-way/elements/common/foundation_check.py` (run after `git add`) | 1 | 202 lines of errors, none in a file of this slice's *Change* (grepped for `data.test.mjs`, `rule-pick-data`, `conditions.ts`, `actions.ts`, `action-targets`, `item-at-least.test`: no line). Before my fix the same grep gave lines 697 and 810 of `data.test.mjs`. The remaining errors belong to files of later slices. Output: `.runs/fc.txt`. |
| `npx eslint` on the 4 files of the *Checks* plus `tests/sim/data.test.mjs`, `tests/sim/item-at-least.test.mjs` | 0 | clean |
| `npx prettier --check` on the same six files | 0 | clean |

Red first: the first try's report shows the test file failing with exit 1 against empty stubs (four assertion failures). I did not repeat that run in the retry, since the test file is the same bytes; this is a check not rerun, not a pass I claim anew.

## Own-work check

Requirement most likely unmet: the exact members of the four groups and the exact 15 questions. Check: `tests/sim/rule-pick-data.test.mjs` (group order, group per condition, target per condition through `conditionTarget`, question per action with an exact table and none elsewhere); passes. Second likely failure, the one that failed the first try: citations. Check: the foundation check, with no line in my files.

## Walk

Alters no behaviour a user sees: the new fields are read by no view yet and the question text is not drawn in this slice.

## Choices (kept from the first try, judged right)

1. Data labels of conditions (for example „Temperatura poniżej”) stay, since they show in rule sentences; the short names of D-290 are matched by the pick slice. Rejected: renaming labels now (visible text outside the slice).
2. The data does not store the order inside a group; the pick slice orders by D-290. Rejected: a new order field (a new decision, not in the Goal).
3. Row 7 of the settlements (the notes „leży na tej mapie” / „w plecaku”) is not in this slice's Goal, *Change* or *Checks*; not made.

## Reaches beyond the dispatch

None (the first try's report and its commit `89e9549a` the handoff names).

## Other places that state what changed

Searched, in the first try, the tests for whole-row expectations of `CONDITIONS` and `ACTIONS`; found `data.test.mjs` and `item-at-least.test.mjs`, both changed. `takesResource` in `src/browser/view/rule-sentence.ts` still holds its own list of kinds (outside *Change*; the view switches in a later slice). Not re-searched in the retry beyond the check of `decision:` lines of the *Change* files (`git diff 2d1a67ce -- tests/sim/data.test.mjs`, all D-290 lines now match).

## Defects left uncorrected

None known in the files of the *Change*.

## Unread material

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`: read whole. `walkthrough.md`, `ui_check.md`: not read (no walk, no screen).
- The frozen task passages, `guidelines/*.md` and the code files of the *Read*: I did not read them again in the retry; I relied on the first try's diff and report, read in full as a diff. `foundations/decisions.md:11008-11048` (D-290): read whole. D-306 (`:11122-11140`): not read.
- `tests/sim/data.test.mjs`: read the edited ranges and the diff, not the whole file.

## Searches not found or unclear

None.

## Working copies

None made. Outputs of runs stand in `.runs/executor-1-retry/` (text files, ignored `.runs/`), and `.runs/fc.txt`; left in place.
