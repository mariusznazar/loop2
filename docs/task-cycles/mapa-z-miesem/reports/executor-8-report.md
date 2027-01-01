# Report — executor of Slice 8

## Status

done with concerns (the concerns: one clause of the Goal about a screen-reader label on the drawing has nothing to attach to; three files changed outside *Change*; the guideline files were read whole only after the code).

## Commits and files

Base 34448f63d.

- `93ba0a217` feat(view): name those fed on a map by their group in the warning of a change, on its drawing and in its lists
- `3f8d4b4b9` test(view): name the decisions the words of those fed hold

| File | + | - |
|---|---|---|
| `src/browser/view/rule-editing.tsx` | 15 | 11 |
| `src/browser/view/rule-panel-edits.ts` (outside *Change*) | 6 | 5 |
| `src/browser/view/rule-panel.tsx` (outside *Change*) | 2 | 2 |
| `src/browser/view/fed-lines.ts` | 6 | 4 |
| `src/browser/view/fed-row.tsx` | 2 | 2 |
| `src/browser/view/terrain-picture.ts` | 5 | 4 |
| `src/browser/view/tile-list.ts` | 5 | 4 |
| `src/browser/sim/data/fed-people.ts` | 0 | 3 |
| `tests/view/fed-group-words.test.mjs (new)` | 145 | 0 |
| `tests/view/rule-editing.test.mjs` (outside *Change*) | 6 | 2 |

Total: 10 files, +192 -37.

## Choices and adaptations

- **Mismatch, drawing and screen reader.** The Goal says "the drawing of the map shows the icon `lynx` and its label for a screen reader". The icons of `terrain-drawing.tsx` are `aria-hidden` and the drawing has no label, on the base too, and neither task (To do 5, 9), D-19 nor the styleguide asks for one. I added none: a new label would also change „Las — rozstaje”, where every word is to stay. A screen reader gets „rysie” from the list of revealed tiles and „Rysie” from the row under the body. If a label on the drawing is wanted, it is a new requirement.
- `end-window-lines.ts` is unchanged: since Slice 7 the requirement carries its group, so „najdłużej najedzone rysie” already showed on the base. Its two new cases passed before the code.
- The warning needs the group, which `SolvingDef` does not hold. `editingReadings` now returns the map (`map`) in place of `solving`, and `rule-panel.tsx` passes it to `RuleEditingBottom`. Rejected: a second prop beside `solving` (two values read from one map). Cost if wrong: three lines.
- `copyNote` takes the group of a map that asks for `fedStreak` as present. `rule-editing.test.mjs` laid the solving condition of „Las — rozstaje” on Las without its fed, a map the data do not hold; its fixture now lays the fed too. No assertion changed. Rejected: a fallback sentence in the product for that case.
- `FED_LABEL` became `fedLabel(run)`.

## Checks

At least 9 GB of memory free before each run, `NODE_TEST_CONCURRENCY=2`.

- Written first, before the code: `npm test -- tests/view/fed-group-words.test.mjs` exit 1, 6 pass, 4 fail: the four lynx cases of the warning („wędrowców”), the drawing (no `lynx.svg`), the list („wędrowcy”) and the label („Wędrowcy”). The six others passed: all of „Las — rozstaje” and the lynx end window (above).
- After the code, each exit 0 by `npm test -- tests/view/<file>`: `fed-group-words` (10), `fed-end-window` (4), `fed-terrain` (7), `fed-row` (8), `rule-editing` (23), `icons` (47), `rule-editor` (51), `program-panel` (62), `extraction-words` (6), `fed-header` (3), `fed-pictures` (5). After the `decision:` lines `fed-group-words` again: 10 pass, 0 fail.
- `git grep -n 'FED_GROUP\b' -- src tests balance`: nothing (exit 1).
- ESLint and `prettier --check` on the changed files: exit 0.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 error, 0 warn (run before the second commit, which changed only test comments).
- Not run: `npm test` whole, `tests/quality` (rules of this computer).
- No command ran longer than 15 minutes.

## Own-work check

Requirement most likely missed: "On „Las — rozstaje” every word and icon stays", since the words moved from a constant to the map. Check: the rozstaje half of `fed-group-words.test.mjs` (end window, warning, drawing, list, row label), passing on the base and after the change.

## Walk

Change seen by the user: on „Las — wykrot” the warning of a change of the copy, the icon on the drawing, the name in the list of tiles and the label of the row under the body name the lynxes. Shared code: `editingReadings` (every rule editing), `terrainPicture` and `tileList` (every map run).

Where: `npm run local`, https://127.0.0.1:55149, Playwright CLI headless Chromium, Windows 11; computer 1280x720 and phone 360x740 with touch. State composed with `executor-8-walk-state.mjs` (beside this report): a run on `forestUprooted` at minute 100, longest fed stretch 60, the character about to die of hunger, the lynx tile revealed.

| Case | By what | Verdict |
|---|---|---|
| Lynx head on tile 2,2 of the drawing | DOM and screenshot, both layouts | passed |
| List of tiles says „rysie” | tab „Teren”, both layouts | passed |
| Row under the body labelled „Rysie” | `aria-label` read, both layouts | passed |
| Warning „Zmiana zeruje passę i czas najedzonych rysiów.” | editing of rule 1.1, both layouts | passed |
| End window „najdłużej najedzone rysie 60/360” | the run ends in a death, both layouts | passed |
| Phone: no side scroll, no text over its frame, touch targets | `phone-measure.js` on the rule editing and the end window | passed |
| Side observation | console: no message | nothing |

What I did not check: „Las — rozstaje” in the browser (the tests hold its words and icon); the large map window (same `TerrainDrawing`); a real screen reader. No requirement of this slice's Goal is left to a later slice; the scene is Slice 6's.

Screenshots (public screenshots repository, made-up account, no address visible):
- ![screen of Las — wykrot: lynx on the drawing, „rysie” in the list](https://github.com/mariusznazar/screenshots/blob/daa1fcc84524079ba5f4b062a08d3fee32535407/loop2/mapa-z-miesem/slice8-wykrot-screen.png?raw=true)
- ![warning of a change on the phone](https://github.com/mariusznazar/screenshots/blob/daa1fcc84524079ba5f4b062a08d3fee32535407/loop2/mapa-z-miesem/slice8-wykrot-warning-phone.png?raw=true)
- ![end window on the phone](https://github.com/mariusznazar/screenshots/blob/daa1fcc84524079ba5f4b062a08d3fee32535407/loop2/mapa-z-miesem/slice8-wykrot-end-phone.png?raw=true)

## Reaches beyond the dispatch

- `rule-panel-edits.ts`, `rule-panel.tsx`: where the note gets its data.
- `rule-editing.test.mjs`, `fed-end-window.test.mjs`, `fed-terrain.test.mjs`, `fed-row.test.mjs`, `fed-header.test.mjs`, `tests/sim/laid-map.mjs` and fixtures: fixtures and `decision:` lines.
- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`, `map-rows-cook.ts` (lynx row): the walk.
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: the method.

## Working copies

- `.runs/executor-8/` (edit scripts, walk scripts, logs, screenshots, clone of the screenshots repository) and `.playwright-cli/`: removed.
- Kept: `reports/executor-8-walk-state.mjs`; `.runs/checks/slice8-console.txt` (as the play skill gives).
- The local start was stopped and the browser closed.

## Other places that state what changed

Searched with `git ls-files | xargs rg -U` (without `.the-way`): „najedzonych wędrowców”, `FED_LABEL`, `FED_GROUP`, `copyNote(solving`, "what the map of the run asks".

- Changed: comments of `terrain-picture.ts`, `tile-list.ts`, `rule-editing.tsx`, and `rule-panel-edits.ts` (the last outside *Change*).
- Left, still true: styleguide line 1029 and D-302 (both name both words), `FED_GROUPS.wanderers.wellFedOf`, the tests' sentences about „Las — rozstaje”.
- `.claude/skills/loop2-scene-art/SKILL.md:302` and `.agents/…` („Idź — wędrowcy”) stay for Slice 14, as the merge report says.

## Unread material

- The guideline files of *Read* (`coding.md`, `testing.md`, `coding-browser-module.md`, `styleguide-browser-view.md`, `src/browser/AGENTS.md`) were read whole only after the first commit, not before the change (a deviation). Before it I had searched the styleguide and read no more than the opening of the others. Reading them led to one change: the `decision:` lines of the second commit (testing through `make-change`); I found no other departure in the diff.
- `src/browser/view/status-row.ts`: only the requirement functions, by search.
- `foundations/part_map.md:3-35`, D-302, D-19 and D-368: read whole.

## Searches not found or unclear

- "its label for a screen reader" of the drawing of the map: no such label exists (see *Choices and adaptations*).
