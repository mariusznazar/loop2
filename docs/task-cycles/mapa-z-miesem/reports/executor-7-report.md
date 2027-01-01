# Report — executor of Slice 7

## Status

done with concerns (the concerns: two small mismatches with the plan, one test changed outside *Change*, tests that already fail on the slice base).

## Commit and files

- `34448f63d` feat(view): name those fed on a map by their group on its page, in the lists and in the header
- `guidelines/styleguide-browser-view.md` +5 -5
- `src/browser/sim/solving.ts` +7 -2
- `src/browser/view/catalog-lines.ts` +6 -4
- `src/browser/view/map-lines.ts` +11 -4
- `src/browser/view/status-row.ts` +6 -4
- `tests/sim/fed-goal.test.mjs` +2 -0 (outside *Change*)
- `tests/view/fed-header.test.mjs` +16 -3
- `tests/view/fed-map-lines.test.mjs` +31 -0

## Checks

Written first, before the code:
- `npm test -- tests/view/fed-map-lines.test.mjs` exit 1: 6 pass, 2 fail (the two lynx cases; „2 wędrowców” for „2 rysie”, „najedzeni wędrowcy” for „najedzone rysie”).
- `npm test -- tests/view/fed-header.test.mjs` exit 1: 2 pass, 1 fail (the lynx bar).

After the code (`NODE_TEST_CONCURRENCY=2`, at least 10 GB free):
- exit 0: `fed-map-lines` (8), `fed-header` (3), `status-row` (20), `tests/sim/fed-goal` (8), `tests/sim/import-cycles` (3), `fed-end-window` (4), `extraction-words` (6), `held-items-bar` (8), `map-page` (14).
- exit 1: `map-lines` (25 pass, 2 fail), `catalog-lines` (15 pass, 6 fail), `end-window-lines` (11 pass, 1 fail).
- The three with exit 1 were run on the slice base af77faf8b too: the same counts and the same names of failing tests, so none is this slice's. The failing ones: in `map-lines` „the list of maps hides maps until their prerequisites are solved…” and „the page of Las — rozstaje names those to feed, what may not be brought…”; in `catalog-lines` the six list tests of „Postęp” and of the facts of a row; in `end-window-lines` „the way-on buttons after a completion of Las name the maps it opens…”. `end-window-lines` is not in the slice's *Checks*; I did not check whether the Slice 5 lists name it.
- The first run on the base copy failed for a missing `node_modules` (`Cannot find module …typescript-compiler/bin/tsc`, exit 1, no test ran); repeated after `npm ci` through the heavy queue (exit 0).
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- ESLint and `prettier --check` on the changed code and test files: exit 0.
- Not run: `npm test` whole, `tests/quality` (rules of this computer).

## Own-work check

Requirement most likely missed: "`status-row.ts` holds no word of its own" for those fed, and the same text for the goal bar and the header. Check: the lynx cases above plus the walk: both read „Najedzone rysie”; „Las — rozstaje” keeps „Najedzeni wędrowcy” and „240 min najedzeni wędrowcy”. Passed.

## Walk

Change seen by the user: the page of a map, its row in the lists and the header of a run name those who are on the map. Shared code: `solvingRequirements` (header, end window) and `requirementText` (header, goal bars, end window).

Where: `npm run local`, https://127.0.0.1:57759, Playwright CLI headless Chromium on Windows 11; computer 1280x720 and phone 360x740 with touch. State composed with `forestEdge`, `forest`, `forestDeep`, `forestPack` solved.

| Case | By what | Verdict |
|---|---|---|
| Wykrot page: „Do nakarmienia: 2 rysie”, „rysie — widać od wejścia”, „Najedzone rysie 0 / 6 h” | screen, both layouts | passed |
| Wykrot row in the lists: „360 min najedzone rysie” | screen „Postęp”, both layouts | passed |
| Wykrot header: „Najedzone rysie 0/360” | run on the map, both layouts | passed |
| Rozstaje page and row keep „wędrowcy”, „Najedzeni wędrowcy”, „240 min najedzeni wędrowcy” | screen, both layouts | passed |
| Phone layout: no side scroll, no text over its frame, touch targets | `phone-measure.js` on the wykrot page and header | passed |
| Side observation | console | only the expected 401 before sign-in |

What I did not check: the header of „Las — rozstaje” in the running game (the one character was on wykrot; `fed-header.test.mjs` holds the words); the end window (Slice 8); the lynxes on the scene (the run stood at minute 0); the tile table and the drawing of the map during a run (see *Other places*: by the code they still take the wanderers' name and icon on the lynx map; that is not a requirement of this slice's Goal, and I did not look at it on the screen).

Screenshots (pushed to the public screenshots repository; made-up account only, no address visible):
- ![page of Las — wykrot](https://github.com/mariusznazar/screenshots/blob/216e656ecbdb3e84bd5c8a6a99b31a1faef45702/loop2/mapa-z-miesem/slice7-wykrot-page.png?raw=true)
- ![header of Las — wykrot, phone](https://github.com/mariusznazar/screenshots/blob/216e656ecbdb3e84bd5c8a6a99b31a1faef45702/loop2/mapa-z-miesem/slice7-wykrot-header-phone.png?raw=true)

## Choices and adaptations

- The requirement `fedStreak` carries `group: FedGroupDef` (the map's whole group). Rejected: a ready name string, which would put the words of the header into `simulation`; or a pick of two fields, which at run time would still be the whole object. Cost if wrong: one type and two lines.
- `tests/sim/fed-goal.test.mjs` is not in *Change*, but its exact comparison of the requirement had to gain `group: FED_GROUPS.wanderers`. Cause: the Goal asks the requirement to carry what its text needs. No assertion is weakened.
- Mismatch: the plan names styleguide lines 1368 and 1369, but neither (also on af77faf8b^1 and on the task's base 396d8ab68) calls those fed „wędrowcy”; they say „karmieni”. Left unchanged.
- The sentence of the scene (line 1328) now reads „pień, na którym siedzą wędrowcy (rysie pnia nie mają)”.
- `FED_GROUP` (the wanderers' alias) stays in `fed-people.ts`: three modules outside *Change* still import it.

## Other places that state what changed

Searched with `git ls-files | xargs rg -U` (without `.the-way`): „najedzeni wędrowcy”, „Do nakarmienia”, „wędrowcy — widać”, „najedzonych wędrowców”, „Idź — wędrowcy”, `FED_GROUP`.

- Changed: the five styleguide sentences (lines 1029, 1250, 1252, 1328, 1342) and the comments in `status-row.ts` and `catalog-lines.ts`, all in *Change*.
- Named only, outside *Change*:
  - `src/browser/view/rule-editing.tsx:73-74` — `FED_COPY_NOTE` „…czas najedzonych wędrowców.” on every map (task To do 5 asks „najedzonych rysiów”).
  - `src/browser/view/terrain-picture.ts:3,185` (`FED_GROUP.icon`), `src/browser/view/tile-list.ts:2,80` (`FED_GROUP.name`), `src/browser/view/fed-lines.ts:7,16` (`FED_LABEL`) — the wanderers' icon and name on every map.
  - `.claude/skills/loop2-scene-art/SKILL.md:302` and `.agents/skills/loop2-scene-art/SKILL.md:302` — „Idź — wędrowcy”.
- Foundation decisions that quote both words as examples state today's rule; unchanged.

## Foundation rows

Rows 14 and 15 of the handoff name only D-1094 and D-133; both entries were read whole at the handoff's current ranges.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`, whole: to run and walk the game.
- `foundations/` searched for the words above: the search for other places.
- `src/browser/sim/data/map-rows-cook.ts` (lynx row), `tests/sim/fed-goal.test.mjs`, `compose-state.mjs`: test data and state of the walk.

## Working copies

- `.runs/executor-7/base` (worktree of af77faf8b with its own `node_modules`): removed with `git worktree remove --force`, then pruned.
- `.runs/executor-7/` (logs), `.playwright-cli/` (walk scripts, state, screenshots), `.runs/screenshots/` (clone): removed.
- `t.py` and `e.py`, the scripts of my edits, stood in the session's scratchpad instead of my directory under `.runs/` (a deviation); removed.
- Kept on purpose: `.runs/checks/slice7-console.txt` (console of the walk, as the play skill gives).

## Unread material

`guidelines/styleguide-browser-view.md` was not read whole (a deviation): lines 1-382 (roles and the first rules, read after the code was made), lines 1029, 1250, 1252, 1328, 1342, 1368, 1369 whole, and search hits elsewhere; lines 383-1427 are otherwise unread. The rest of the dispatch's *Read* was covered, `foundations/part_map.md:3-35` read after the code was made. `.runs/task-cycles/mapa-z-miesem/task.md` was read from its start through line 80, which covers To do 4 and 5.

## Searches not found or unclear

- Styleguide lines 1368 and 1369 hold no sentence that calls those fed „wędrowcy” (see *Choices and adaptations*).
