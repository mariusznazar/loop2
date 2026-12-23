# Executor report — slice 33

**Status:** done with concerns

**Commits:** `b85231d9` (the lists, the note fix) and `17710f51` (the Goal tests, added on the coordinator's request), both on `task/wytwarzanie-rzemieslnika` above the slice base `dbe2f7e2`. Nothing rewritten.

## Goal, point by point (second pass)

Each point names the test that holds it in `tests/view/rule-picks.test.mjs` (`rule-picks`), `tests/view/program-editor.test.mjs` (`editor`), `tests/view/rule-pick-view.test.mjs` (`view`) or `tests/view/repair-pick.test.mjs` (`repair`). Points marked *new* were added in `17710f51` and pass on the current code, so they hold the existing behaviour rather than a fix; the one product fix is marked *fix*.

1. Both „Skrzesaj” in Ogień right after „Zapal”; „Naostrz” and „Załataj” in Wytwarzanie after „Napraw” (order Wytwórz, Napraw, Naostrz, Załataj): `rule-picks` "the actions stand in six named groups" (fire and crafting lists); `editor` "the actions of the pick stand in six named groups"; `view` and `repair` lists.
2. Prices at the cells: „Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)”: `editor` six-groups test and `view` "the six groups of the pick…"; *new* `rule-picks` "the pick of an action names „Skrzesaj”…".
3. „Sucha hubka” gives „Skrzesaj — ognisko (1 użycie krzesiwa)”: *new* `rule-picks` "the price of „Skrzesaj — ognisko” falls to one use of the flint with „Sucha hubka”…".
4. Target prices „Skrzesaj — Patyk (1 patyk, 1 użycie krzesiwa)”, „Naostrz — Toporek (1 kamień)”, „Załataj — {ubranie} (2 włókna)” (checked as the target labels „Patyk (…)”, „Toporek (1 kamień)”, „Kaftan z włókna (2 włókna)”): *new* `rule-picks` "the pick of an action names…".
5. Price with „Oszczędne krzesanie” keeps „1 użycie krzesiwa”: *new* `rule-picks` "the price … and „Oszczędne krzesanie” leaves it as it is".
6. „Zbierz — Patyk” has no price (target label „Patyk”, cell „Zbierz”): *new* `rule-picks` "the pick of an action names…".
7. Bare „Skrzesaj”, „Naostrz”, „Załataj”, „Zapal”, „Napraw” read no price at their cell: *new* `rule-picks` "the pick of an action names…"; also `editor` list labels.
8. Notes: „{n} w plecaku” under „Skrzesaj — {rzecz}” and „brak w plecaku — reguła poczeka”: `rule-picks` "in a map run a target of „Skrzesaj — {rzecz}”…" (*fix*: `flintItem` was missing from `TAKE_FROM_BACKPACK`; the test was seen failing with `null`, and fails again if the entry is removed) and *new* "the note under a target of „Skrzesaj — {rzecz}”…" for the „brak” form. „Naostrz” and „Załataj” targets carry no note: *new* same test, with the hatchet and the fiber tunic held in the backpack.
9. Time in a map run with the ranks and the first flint's minutes: *new* `rule-picks` "in a map run the time of „Skrzesaj” counts…": 5 min base, 3 min with „Wprawne krzesanie” and a flint piece of shortening 1, 4 min with the flint alone, 1 min floor at shortening 10.
10. Time outside a map run is the data's: same test, "5 min" for both cells outside a run.
11. Greyed states: „Naostrz” and „Załataj” greyed with „gałąź niewykupiona” before the branch is bought, also with the hatchet unknown; with the branch bought and the hatchet unknown, „nie znasz jeszcze celu”; „Napraw” greyed with the branch's reason: *new* `rule-picks` "„Naostrz” and „Załataj” stand greyed with the branch's reason…". Order of the three cells is in the `crafting` list tests above, and the existing `archetype-picks` test covers „Napraw” greyed with its branch's reason.

Not done here: the greyed states of „Załataj” targets in a craftsman's run for items other than the fiber tunic, and the mage's view of these cells, are not tested in this slice. The time test checks the flint piece's shortening only through the first flint piece (one piece in the backpack); a backpack with two flints is not tested.

**Files changed, second pass:** `tests/view/rule-picks.test.mjs` (the Goal tests, +~150 lines, 17710f51). The table above lists the first commit only.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-picks.ts` | 2 | 1 |
| `tests/view/program-editor.test.mjs` | 11 | 1 |
| `tests/view/repair-pick.test.mjs` | 1 | 1 |
| `tests/view/rule-pick-view.test.mjs` | 8 | 1 |
| `tests/view/rule-picks.test.mjs` | 24 | 1 |

## What the slice found and did

The data already had the four actions (`flintCampfire`, `flintItem`, `sharpen`, `patch`) in their groups, and `priceText` already carried the flint's use. The red tests were hand-written lists that did not yet name them, plus the new flint item in the item lists:

- `tests/view/rule-picks.test.mjs`: the „Ogień” list gets `flintCampfire`, `flintItem`; the „Wytwarzanie” list gets `sharpen`, `patch`.
- `tests/view/rule-pick-view.test.mjs`: „Ogień” cells get „Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)” and „Skrzesaj”; „Wytwarzanie” gets „Naostrz”, „Załataj”.
- `tests/view/repair-pick.test.mjs`: „Wytwarzanie” gets „Naostrz”, „Załataj” after „Napraw”.
- `tests/view/program-editor.test.mjs`: the same action lists (`CAMPFIRE_AND_BACKPACK`, the setProgram kind list, the pick groups); the item lists gain `flint` (Krzesiwo) where the data's order puts it, after `stoneHatchet`, and the resource list gains `Krzesiwo` after `Toporek`.

One real gap beyond the lists: the target note of „Skrzesaj — {rzecz}” was missing, because `flintItem` was not in `TAKE_FROM_BACKPACK` in `src/browser/view/rule-picks.ts`, so „{n} w plecaku” never showed under it. D-306 names „Skrzesaj” as taking its targets from the backpack. I added a test first (`tests/view/rule-picks.test.mjs`, "in a map run a target of „Skrzesaj — {rzecz}” taken from the backpack is noted with the pieces held"), saw it fail with `null` for `3 w plecaku`, added `flintItem` to the list, saw it pass, and mutation-checked it: removing the entry fails the test, restoring it passes. The test uses a craftsman run, because the mage's „Skrzesaj” is greyed with „robi to rzemieślnik” and that reason hides the note. The comment of `TAKE_FROM_BACKPACK` now also names „Naostrz” and „Załataj” as taking no note.

No file under `src/browser/sim/` was touched; `combat.ts`, `combat-spells.ts`, `combat-line.ts` untouched.

## Checks

Results are per command, exit code in brackets, all run in the worktree:

- `npm test -- tests/view/rule-picks.test.mjs` — exit 0, 10 pass, 0 fail (before the slice: 1 fail, the crafting and fire lists).
- `npm test -- tests/view/rule-pick-view.test.mjs` — exit 0, 17 pass (before: 1 fail). jsdom, no browser.
- `npm test -- tests/view/program-editor.test.mjs` — exit 0, 61 pass (before: 5 fail).
- `npm test -- tests/view/repair-pick.test.mjs` — exit 0, 5 pass (before: 1 fail).
- `npm test -- tests/view/archetype-picks.test.mjs` — exit 0, 10 pass (already green before; rerun after the code change).
- `npm test -- tests/sim/content-identifiers.test.mjs` — exit 0, 6 pass (src/browser TypeScript changed).
- `npm test -- tests/sim/rules.test.mjs` — exit 0, 6 pass.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, "0 errors". One earlier run exited 1 because my new decision quote in `tests/view/rule-picks.test.mjs` was not a verbatim sentence of D-306; I replaced it with the sentence from `foundations/decisions.md` (D-306, the paragraph "In the second step of the pick…", the sentence "Of the actions that take a target…"), and the rerun passed.
- `npx prettier --check` on the five changed files — exit 0.
- `npx eslint` on the changed files — exit 0.

Each test run was one at a time, with `npm test -- <file>`. No full `npm test`, no browser.

## Not checked by this slice

- The Goal's other behaviour — that in a map run „Skrzesaj — ognisko” reads „(1 użycie krzesiwa)” with „Sucha hubka”, that its time counts the bought ranks and the first flint's minutes, and that a craftsman's „Naostrz” reads greyed „gałąź niewykupiona” and then „nie znasz jeszcze celu” — I did not write new tests for these. The existing tests I ran cover the list shape, prices at cells, the note sentence and the greyed reasons where they already had cases; I did not confirm each of these Goal points one by one. A reviewer should check the Sucha hubka price and the time text, which I did not probe.
- The `task.md` walkthrough (`walkthrough.md`) and UI screenshot check (`ui_check.md`): not done; no browser was used, per the handoff.
- Full `npm test` was not run, per the handoff.

## Working copies

None made. The worktree itself was the working copy. Logs were written under `.runs/` and removed by name afterwards.

## Other places that state what changed

The search was limited to the test files the handoff names and to the product file of the note list; I did not run a repository-wide phrase search. In those files the hand lists above were the places that stated the cells by name. The `TAKE_FROM_BACKPACK` doc comment in `src/browser/view/rule-picks.ts` was updated in the same change. Other places (for example the editor's hint text or `tests/view/rule-picks.test.mjs` cases I did not open) are not covered by this search.

## Searches not found or unclear

- Whether the Goal's Sucha hubka and time texts are exercised by an existing test: not located in this slice.
