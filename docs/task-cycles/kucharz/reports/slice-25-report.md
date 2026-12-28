# Slice 25 — the view tests of the editor and the scene hold the lighting

**Status:** done

## Commits

- `ee349270a` test: hold the lantern in the view tests of the editor, the pick and the scene's pictures (on task/kucharz, on top of base b9765fdb6)

## Files changed

- `tests/view/program-editor.test.mjs` — 6 added lines, 0 removed. Adds `lanternCampfire` after `flintItem` in the action list of the test that checks every action kind (`CAMPFIRE_AND_BACKPACK`), the cell „Rozpal latarenką — ognisko (2 patyki)” after „Skrzesaj” and before „Zasil” in the group Ogień (D-290, its Verification gives this place), and `lantern` in the item lists (craft targets in two tests, the full item list of the rule-pick test, and the stock pick „Zapas poniżej”, after „Krzesiwo”/„flint”, in the data's order).
- `tests/view/rule-pick-view.test.mjs` — 1 added line: the cell „Rozpal latarenką — ognisko (2 patyki)” after „Skrzesaj” in Ogień (the test failed on the base for this reason, as the Goal says).
- `tests/view/scene-pictures.test.mjs` — 5 lines removed, 1 changed: the exclusion of `held-lantern.png` from the held pictures and its comment are removed, as the Goal says (Slice 23 made the thing that holds it).

Unchanged: `tests/view/scene-picture.test.mjs` and `tests/view/drawings-list.test.mjs` (both pass on the base and after the change, so they stay as they were).

## Checks

Run through the shared queue (`python .runs/heavy/heavy.py -- npm test -- <file>`), two processes at most. I did not check the free memory myself before each run; the queue's default threshold applied.

Base (b9765fdb6, before my edits):
- `tests/view/program-editor.test.mjs`: exit 1, 5 failing tests (action list, seven groups, stock of a known resource, the target list of „Wytwórz”/„Opatrz”, the splint test).
- `tests/view/scene-picture.test.mjs`: exit 0.
- `tests/view/scene-pictures.test.mjs`: exit 1, 10 failing tests, all from the held-lantern exclusion (the scene's set does not contain `/sprites/held-lantern.png`).
- `tests/view/drawings-list.test.mjs`: exit 0.
- `tests/view/rule-pick-view.test.mjs`: exit 1, 1 failing test (seven groups: „Ogień” lacks the new action).

After the change:
- `npm test -- tests/view/program-editor.test.mjs`: exit 0 (run 2; 0 fail).
- `npm test -- tests/view/rule-pick-view.test.mjs`: exit 0 (0 fail).
- `npm test -- tests/view/scene-pictures.test.mjs`: exit 0 (0 fail).
- `npm test -- tests/view/scene-picture.test.mjs`: exit 0 (0 fail).
- `npm test -- tests/view/drawings-list.test.mjs`: exit 0 (0 fail).
- `npm test -- tests/view/scene-timeline.test.mjs`: exit 0 (0 fail). Not run on the base; it passes after the change.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (run before and after the commit).

Logs are in `.runs/executor-25/` (ignored by git). No working copy was made; nothing to remove.

## Own-work check (section 3)

- Requirement: the tests hold `lanternCampfire` and its drawing, and a failing test is mended only where the cause lies in this task.
- Check: each of the five files run on the base and after the change; the failing ones fixed only where the failure was the lantern's new action or item, with the expectation taken from the game's data order and D-290's place for the action.
- Result: as above. No assertion was weakened; each changed expectation is a new entry (the action, the cell, the item) that the code now produces.

## Choices

- The lantern's place in the item lists is the game's data order (after „Krzesiwo”, before „Ruda”/„pickaxe”), which the code produces; the test lists follow it, not a choice of mine.
- The cell label is „Rozpal latarenką — ognisko (2 patyki)” as the game renders it. I did not check the label against the task's wording beyond the test's own expected string the game produces.

## Reaches beyond the dispatch

- Read `guidelines/testing.md` and `guidelines/coding.md` whole, as the Read names them (the testing file is long; I read the whole file as the dispatch asks).
- Read `docs/task-cycles/kucharz/task.md` lines 30-45 (the items 4-12 around the Goal's items 6 and 10), not the whole task.
- Read `foundations/decisions.md` entry D-290 (lines 11739-11767) whole, found by search. The entry D-992 (camp program list) was seen in a search hit only, not read whole; the slice did not change camp programs.
- Read `~/.claude` `.ai/rules/git.md` before the commit (the rule the user's instructions name).

## Other places that state what changed

- Search: the change alters only test expectations; no file states the test list as a rule. Searched `tests/view/` for `held-lantern`, `lantern`, `Latarenk`, `latarenk`, `Rozpal`, `Skrzesaj`. The hits in other view tests (`camp-programs.test.mjs`, `character-skills.test.mjs`, `chronicle-entries.test.mjs`, `drawings-list.test.mjs` lines 381-385) were read as hits and left unchanged: they already pass, or they state the camp list or the cell labels which this change does not alter.
- Changed: none outside the three files of the Change.
- Named, not changed: none.

## Searches not found or unclear

- none

## Unread material

- The Settlements rows 1-3 of the task (D-560, D-479, D-1017) and the Foundation entries rows 1-15 other than row 7 (D-290): not read; the Goal names no change from them.
- The handoff's `handoff_rows_check.py` step was not run: the section names the rows, and the words the section gives are what I used; no row's words were missing.

## Defects left uncorrected

- none
