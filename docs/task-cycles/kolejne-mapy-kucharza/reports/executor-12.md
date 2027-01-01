# Executor of slice 12 — report

- **Status:** done with concerns (one test of the slice's files was already failing on the slice's base and is repaired here; `scene-stage-landscape.test.mjs` is left unchanged; scripts and logs were first put in the session's scratch directory, against the handoff).
- **Commit:** 3f872af25ae43a85b52139790a40f78307944ab7 `test(view): :white_check_mark: hold the words, the icons and the pictures of the residents and the traders`

## Files changed (added / removed)

- `tests/view/drawings-list.test.mjs` 57 / 1
- `tests/view/fed-end-window.test.mjs` 37 / 0
- `tests/view/fed-group-words.test.mjs` 22 / 2
- `tests/view/fed-map-lines.test.mjs` 71 / 0
- `tests/view/fed-terrain.test.mjs` 36 / 0
- `tests/view/scene-pictures.test.mjs` 8 / 1
- `tests/view/scene-stage-landscape.test.mjs` unchanged, see below

No product code is changed. No screen was found to hold a word of its own: every new case passes on the words from the data, and a search of `src/browser` outside `sim/data` for the group words finds doc comments alone.

## Checks

Each was run after a wait for 5 GB of memory and disk in the first batch (11.9 GB and 49.9 GB free before it), through `heavy.py`.

- `python .runs/heavy/heavy.py -- npm ci`: exit 0.
- `npm test -- tests/view/fed-group-words.test.mjs`: exit 0.
- `npm test -- tests/view/fed-map-lines.test.mjs`: exit 0.
- `npm test -- tests/view/fed-terrain.test.mjs`: exit 0.
- `npm test -- tests/view/fed-end-window.test.mjs`: exit 0 (run again after the last edit: exit 0, 6 pass).
- `npm test -- tests/view/scene-pictures.test.mjs`: exit 0.
- `npm test -- tests/view/scene-stage-landscape.test.mjs`: exit 0 (20 pass, the file as on the base).
- `npm test -- tests/view/drawings-list.test.mjs`: first exit 1 (37 pass, 1 fail, see below), after the repair exit 0 (38 pass).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx prettier --check` on the changed files: pass. `npx eslint` on the seven files of the slice: no output, before the last small deletion in `fed-end-window.test.mjs`. A later `prettier`/`eslint` run over the glob `tests/view/*.test.mjs` did not start ("The command line is too long"); eslint was not repeated after that deletion.
- Not run: the quality tests, the whole directories and the full gate.

The tests are of data and words that slices 2, 3, 7 and 8 made, so they passed at their first run; no test was written failing first.

## A test that failed on the base

`drawings-list.test.mjs`, "the names of the present data label the groups and their motions": the list of the slope's backgrounds lacked „Zbocze — chata”. Run on the base's test file (a copy of `HEAD`'s file as `tests/view/zz-base-probe.test.mjs`, `node --test --test-name-pattern="names of the present data"`, removed after): fail, with the same difference. The product code is the base's, as this slice changes none. Repaired by adding the one name in the order of the data; the assertion stays exact.

## scene-stage-landscape.test.mjs

Nothing in it had to learn the new layouts: its one case over all layouts (which of them bound the haze at the foot) already includes `slope13` and `wasteland5`, which bound none. I tried a case that the shadows hold the whole shadow of the hut and the wagon, and dropped it: it passed with the backgrounds taken out of `PLACED` in `stage-light.ts`, and passed with `LINE_BEHIND_SHADOWS` replaced by `FARTHEST_THING_LINE`, where the existing berry-bush case fails. It caught no break that the file did not already catch. Both temporary edits of `stage-light.ts` were restored with `git checkout`. The layout rules of the two layouts are held through `layout-rules.mjs` by other test files, not run here.

The hut in both states of its window is held in `drawings-list.test.mjs` (a row per state) and, before this slice, in `fed-pictures.test.mjs`.

## Own-work check

Requirement most likely missed: "for both new maps the words and the icon of their group". Check: a case per map in the group words (end window, warning, drawing icon, list of tiles, label of the row under the body), the page, bar, catalogue row and reward, the icon and row name in `fed-terrain`, the end window's bar and recipe sentence. All pass. No walk: the slice alters no behaviour a user sees, since it changes tests only.

## Choices

- New cases for the two maps read the real rows of `MAPS`, not laid copies, where the words of the map are at stake. Rejected: laid data alone, which would not see a wrong group on a map. Cost if wrong: a change of a map's numbers (120, 360 minutes) changes these tests too.
- The crops of the two new groups on the drawings page are written as literals derived by hand: residents `{164, 27, 160, 125}`, traders `{154, 48, 182, 104}`.

## Other places that state what changed

none (test files only; the one renamed test title and one header comment are stated nowhere else that I know of; no repository search was run for them).

## Reaches beyond the dispatch

`tests/view/layout-rules.mjs`, `fed-pictures.test.mjs`, `scene-fed.test.mjs`, `src/browser/view/stage-light.ts`, parts of `drawings-list.ts`, decisions D-19, D-133, D-135, D-1006, D-302 (quoted by the tests), `scripts/test.py`: to see what is already held, to derive the crops and to judge the shadow case.

## Working copies

- Against the handoff, the edit script, the run script and the test logs stood in the session's scratch directory `the session's scratch directory`, not in `.runs/executor-12/`. All of mine are removed. A `handoff.py` there is not mine and stays.
- `tests/view/zz-base-probe.test.mjs` in the slice's worktree: removed.

## Unread material

`guidelines/testing.md` was read whole only after the commit, and the tests were then checked against it: no change needed. The slice's other *Read* files were not all read whole: `guidelines/coding.md` in part (its head, the table of kinds, the first rules), `src/browser/AGENTS.md` whole, `guidelines/coding-*.md` not opened, `guidelines/styleguide-browser-view.md` not read, `foundations/part_map.md` not read, D-1097 and D-1094 whole. `fed-people.ts` and `map-rows-cook.ts` read whole; `drawings-list.test.mjs` in part (the ranges around what I changed).

## Searches not found or unclear

none
