# Report of the author — scena-kafelek

**Status:** done

**Commit:** 7fd82ab5 `feat: :sparkles: show in the scene only the props that lie on the character's tile` (branch `task/scena-kafelek`, base e3bcef95). Not pushed.

## Files (added / removed lines)

| File | + | - |
|---|---|---|
| foundations/decisions.md | 19 | 8 |
| src/browser/sim/data/scene.ts (comment only) | 3 | 3 |
| src/browser/sim/program.ts (`stockHere` exported) | 1 | 1 |
| src/browser/view/scene-host.ts | 4 | 0 |
| src/browser/view/scene-memory.ts | 33 | 3 |
| src/browser/view/scene-picture.ts | 8 | 5 |
| src/browser/view/scene-props.ts (new) | 115 | 0 |
| src/browser/view/scene-readings.ts | 13 | 0 |
| src/browser/view/scene-thing.ts | 8 | 3 |
| src/browser/view/scene-timeline.ts | 2 | 6 |
| src/browser/view/stage-things.ts | 8 | 1 |
| tests/view/layout-rules.mjs (comment) | 1 | 1 |
| tests/view/scene-described-movement.test.mjs | 2 | 1 |
| tests/view/scene-host.test.mjs | 73 | 0 |
| tests/view/scene-marks.test.mjs | 36 | 0 |
| tests/view/scene-picture.test.mjs | 16 | 21 |
| tests/view/scene-prop-changes.test.mjs (new) | 215 | 0 |
| tests/view/scene-props.test.mjs | 6 | 3 |
| tests/view/scene-timeline-effects.test.mjs | 14 | 9 |
| tests/view/scene-timeline-fixture.mjs | 15 | 3 |
| tests/view/scene-timeline.test.mjs | 10 | 6 |

## What was built

- `sceneDrawing` gives the props of those resources of the map of which `stockHere` counts at least one piece on the character's tile.
- `scene-props.ts` keeps what comes and goes: each change runs evenly over 300 ms of the scene time from the opacity visible at that instant. The scene's memory advances it at each reading and places the props at once at a first draw, a map run started, a discovery, a death and a completion.
- The host has the props stand at once while the scene is out of sight or has no stage, and so does the first reading taken after a hidden tab, which brings the time that passed there.
- The stage draws a prop at its opacity and lets it throw its shadow from opacity 0.5 up.

## Checks

| Command | Exit |
|---|---|
| `npm ci` (queue) | 0 |
| First failing run, before the code: `node scripts/build.mjs && node --test --test-concurrency=2 tests/view/scene-prop-changes.test.mjs` | 1 — 16 of 16 failed on their assertions |
| The new tests of the host and the stage were written together with the code, so they had no failing run before it. Instead each was run against a copy of the built file with one line broken: the settling in the host's `draw`, the debt after a hidden tab, its clearing, the case of no stage, `material.opacity`, the threshold of the shadow, the settling in `runsEnded`, both halves of `placed \|\| stopped`, reduced motion | 1 in each of the 10, by the test that names the behaviour. Two tests failed in none of them: the one of the player's pause in `scene-host.test.mjs` and "a prop drawn after its way is whole again on the same stage" in `scene-marks.test.mjs` |
| `node --test --test-concurrency=2 tests/view/scene*.test.mjs tests/*.test.mjs tests/view/*fight*.test.mjs`, before the old tests were changed | 1 — 6 of 1307 failed, the six listed under "Changed tests" |
| The final batch (queue): `tests/view/scene*`, `drawings*`, `run-screen*`, `camp*`, `tests/*.test.mjs` | 0 — 1507 of 1507 |
| `node scripts/build.mjs --check` (typecheck) | 0 |
| `npx eslint` and `npx prettier --check` on the changed files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 at first (D-316 had 737 words, at most 600), 0 after the split into D-1012 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `python -B -m unittest discover -s tests/quality -p "test_*.py"` (queue) | 0 — 127 tests, 361 s |
| ten files of `tests/invariants` (queue): simulation_isolation, simulation_type_check, cross_part_imports, loop2_container_sprites, sprite_file_content, application_build_drawings, application_build_output, browser_view_framework, design_token_sources, node_script_rules | 0 each |

The typecheck, ESLint and the first run of the check of the instructions came before the last edits of comments and of the decisions; the quality tests, which run ESLint and the size rules on the tree, came after them.

**Not run:** the full gate `npm test`, by the human's rule for this computer (CI runs it); the other invariant tests and the other tests of `tests/view`, `tests/sim`, `tests/server` and `tests/browser`; `flashes.mjs`, since the largest prop takes 29 × 27 px of the scene, 3132 px on the screen at the large size, against the 21,824 px of the quarter field of D-317.

**A slip:** the batch of 1307 tests ran directly in 2 processes and not through the shared queue (3 minutes). Of the memory I read about 15 GB free before the quality run and 11.8 GB before the browser; I did not read it before every single test run.

No check ran longer than 15 minutes.

## Own-work check

| Requirement | Check | Result |
|---|---|---|
| 1. Prop only of what lies on the revealed tile | tests of `sceneDrawing`: one piece, stock 0, empty, unrevealed; walk case 1 | holds |
| 2. Gathered out vanishes, comes back with one piece | test over the times 0, 75, 300 ms and the return; walk case 3 | holds; the renewal itself was not walked |
| 3. Move and reveal; a prop of both tiles unchanged | tests; walk cases 2 and 4 | holds |
| 4. 300 ms at every pace, reversal, pause, shadow at half | tests; walk cases 2, 5 and 6 | holds |
| 5. At once at the named times | tests of each; walk cases 7 to 12 | holds; a death, a solving and a return after a load in the middle of a change only by tests |
| Acceptance: vanishing starts at the end of the action; no gathering at a prop that vanishes or is gone | test that passes real simulated time through a gathering of the last piece at 1× and 16×, every 50 ms | holds for „Zbierz” |

For „Obchód”, „Odłup” and „Rozłup” the acceptance rests on the code and not on a run: the task says all of them take the stock at the end of the action, and the scene takes the next action in the same reading.

## The walk

Windows 11, headless Chromium of Playwright CLI 0.1.22, drawn by the graphics card (NVIDIA RTX 3070 Ti, Direct3D11), https://127.0.0.1:61068, a composed game on „Zbocze”, the clock of the page held. The opacity was measured on screenshots: the share of the stone between a picture without it and one with it.

| Case | By what | Verdict |
|---|---|---|
| 1. No prop on an unrevealed tile | browser | passed: bare snow at minute 0 |
| 2. The reveal brings the props over 300 ms | browser, pixels | passed: 0.00, 0.22, 0.49, 0.77, 1.00 at 0, 75, 150, 225, 300 ms after the first reading that shows it |
| 3. The last stone goes when the gathering ends | browser | passed: full while the action runs, half after 150 ms, gone after 300 ms, sticks unchanged |
| 4. A move to another tile: sticks stay, the bush comes | browser | passed for what stands before and after; the change on the way was not caught in a picture |
| 5. The player's pause | browser, pixels | passed: 0.21 before; the pictures 20 ms and 5 s into the pause equal byte for byte; 0.39 at 50 ms after „Wznów”, whole after it |
| 6. 16× | browser, pixels | passed: 0.01, 0.26, 0.54, 1.04 at 0, 80, 160, 320 ms |
| 7. Reduced motion | browser, pixels | passed: whole 20 ms after the reveal, and after the setting is turned off |
| 8. Another screen and back in the middle of a change | browser, looked at | passed: whole at the return, in the grey of the pause |
| 9. A hidden tab, with readings and with a jump of the clock | browser, pixels | passed: whole at the return. The hiding was made by setting `document.visibilityState` and sending its event, not by a real second tab |
| 10. A scene scrolled out of the window over the reveal (phone layout) | browser, looked at | passed: whole at the return |
| 11. „Restart” in the middle of a change | browser, pixels | passed: the new run's unrevealed tile stands bare at once |
| 12. A discovery at the reveal | browser, pixels | passed: whole at once while the plaque comes out |
| 13. Phone layout, 360 px with touch | browser | passed: no scroll to the side, the change at the small scene size |
| Side observation | browser | the console held only the expected 401 before signing in, 409 from my own replacing of the save, and one `saved-game-rescue` line from a composed state of mine that was not valid |

**What I did not check:** a renewal of a piece, a death and a solving, the campfire and the furnace beside a changing prop, and „Przywołaj” in the browser; the shadow at half of the change as a measured picture (a test holds the switch); other maps than „Zbocze”; a browser other than Chromium. Nothing fell wrong, so nothing was corrected.

**Errors outside the task's scope:** none met.

## Screenshots

Public repository for screenshots, branch `loop2/scena-kafelek`, commit 2d2e5924340ba0f9b64333506d2fe802b0b8c3a6; both looked at before the push:

- ![The scene of Zbocze by the tile: before the reveal's change, half way, whole, the last stone going, the sticks alone, the next tile with the bush](https://github.com/mariusznazar/screenshots/blob/2d2e5924340ba0f9b64333506d2fe802b0b8c3a6/loop2/scena-kafelek/scene-by-tile.png?raw=true)
- ![The phone layout half way through the change](https://github.com/mariusznazar/screenshots/blob/2d2e5924340ba0f9b64333506d2fe802b0b8c3a6/loop2/scena-kafelek/phone-half-way.png?raw=true)

## Foundation entries

- **D-316, changed — `row 1`.** English: the scene shows a resource's prop only while the character's revealed tile holds at least one piece of it, and one gathered out vanishes. Polish: scena pokazuje rekwizyt zasobu tylko wtedy, gdy na odkrytym kafelku postaci leży co najmniej jedna jego sztuka, a zebrany do końca znika. The campfire's sentence keeps its meaning and stands by itself. The old rejected way that is now the decision is gone; the old way, the greyed resources and the icon of „Przywołaj” from the edge (question 4) are added.
- **D-1012, new — `the cycle's`, holds rows 2 and 3.** English: a prop appears and vanishes over 300 ms at every pace, one on both tiles stands unchanged, its shadow turns at half, the campfire and the furnace appear at once, and at the starts, returns, stops of time and under reduced motion the props stand at once. Polish: rekwizyt pojawia się i znika przez 300 ms w każdym tempie, leżący na obu kafelkach stoi bez zmiany, cień przełącza się w połowie, ognisko i piec są od razu, a na starcie, po powrocie, przy zatrzymaniu czasu i ograniczeniu ruchu rekwizyty stoją od razu. Why a new decision: with the three rows D-316 had 737 words against the limit of 600, so the rows that can change on their own went into an entry of their own. D-1012 also says what the task gives and the rows do not: the reversal, the pause and „neither darker nor lighter”. No pair of examples was added.

The number D-1012 may meet one of the other two sessions' at the merge.

## Changed tests, each with its cause

The cause of all is point 1 of the task: the props no longer stand always.

- `scene-picture`: "the props stand always, also on a tile holding none of them" became "a tile that holds four resources has their four props"; "the props stand the same whatever the mage is doing" now gives the tile a stock written out, so that it compares two props and not two empty lists.
- `scene-props`: the test of each map puts one piece of each resource of the map on the tile.
- `scene-timeline` (two tests), `scene-timeline-effects` and `scene-described-movement`: the same assertions on a tile that holds the four resources.
- The lines `decision:` with the replaced sentence quote the new sentences of D-316, those of the campfire its own.
- The fixture's `sent` takes an action and `onTile` is new. No invariant test was changed.

## Other places that state what changed

Searched, in English and Polish: `props … always`, `map holds`, `map's resources`, `rekwizyt`, `zasob… mapy`, `D-316 "The props`, over src, tests, guidelines, foundations, the skills and README.

- Changed: the comments of `SCENE_PROPS`, of `props` in `SceneDrawing`, of `propThings`, of `orderFaults` in `tests/view/layout-rules.mjs`, the heading in `scene-timeline.test.mjs`.
- Named only: `guidelines/styleguide-browser-view.md` ("na mapie stoi naraz najwyżej sześć rekwizytów") stays true as an upper bound; its section on the map run does not tell of the change of the props, and `guidelines/coding-browser-module.md` has no row for `scene-props.ts`; I changed neither, since nothing in them became false.
- No code was taken over.

## Choices

- A change that turns round takes the full 300 ms from what is visible, rather than the share left. Cost if wrong: a reversal lasts up to 300 ms longer than it could.
- The shadow follows the opacity 0.5, so in a reversal it turns where the picture is half visible and not at the half of the time. Rejected: the half of the time, by which a prop at 0.25 could throw a shadow.
- After a hidden tab the first reading that brings something new places its props at once; an ordinary change in that one reading is then not smooth. Rejected: the same for every return to sight, which would make ordinary changes jump after a scroll.
- Props also stand at once while the pictures of the map are on their way. The task does not name it; otherwise a change nobody saw could be met half way.
- A change that comes in the same reading as the player's pause waits at its start until „Wznów”: a prop gathered out in that reading stands whole through the pause.
- The opacity is set on the material of the picture, which every thing with that picture shares. It rests on D-720, by which every resource has a picture of its own.

## Reaches beyond the dispatch

- D-425 (the size limits), `ui_check.md`, `walkthrough.md`, `guidelines/coding-simulation-module.md` (for the export of `stockHere`), and the code of `clock.ts`, `run-entry.ts`, `scene-view.tsx`, `state-store.ts`, `stage-light.ts`, `scene-gathering.ts`: read, to know how readings reach the scene.
- The push of two screenshots to the public repository for screenshots, as the play skill gives.

## Working copies

`.runs/author/` (scripts and logs), `.playwright-cli/` (scripts, states, pictures), `.runs/screenshots/` (clone) and `.runs/checks/` (empty), all in the task's worktree, removed before the return. The local start was stopped and the browser closed. Left, as files the product's own tools make: `node_modules`, `dist`, `.runs/quality-venv`, `.runs/local-start`.

**Unread material:** none.

**Searches not found or unclear:** none.
