# Executor report: slice 21 — the archetype's icon on the drawing of the map

**Status:** done with concerns (the later-run half of the walk is unchecked; see Walk).

**Commit:** `16d6c0f3` — `feat: :sparkles: draw the archetype's icon on the revealed tile its figure stands on` (base `5266b490`, not pushed).

**Files changed (+142 / −2 over 3 files):**
- `src/browser/view/terrain-picture.ts` — +24/−1 (new `archetype` field on `PictureTile`; `figureHere` computed from `run.figure`, revealed tiles only; the icon is placed after the resources' and the campfire's places; the icon file is read from `ARCHETYPES[archetype].icon`).
- `src/browser/view/terrain-drawing.tsx` — +5/−1 (renders `tile.archetype` as an `Icon` with class `icon`, never `dimmed`, after the campfire; doc comment updated).
- `tests/view/terrain-picture.test.mjs` — +114 (five new cases, appended at the end).

## Checks

| Check | Command | Result |
|---|---|---|
| New cases written first, failing for the expected reason (`drawn.archetype` undefined vs expected `/icons/anvil.svg`, and `undefined` vs `null`) | `npm test -- tests/view/terrain-picture.test.mjs` | exit 1, 5 of the 5 new cases failing on assertions (16 pass, 5 fail) (run record: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-21-red-run.txt`) |
| Same file after the change | `npm test -- tests/view/terrain-picture.test.mjs` | exit 0, 21 pass, 0 fail (one of my own assertions was wrong in the first green run: `tile !== drawn` compared fresh objects; fixed to compare col/row; then green) |
| Icons | `npm test -- tests/view/icons.test.mjs` | exit 0, 51 pass |
| Build | `npm run build` | exit 0 |
| Cross-part imports (new import of `sim/data/archetypes.js` in the view) | `npm test -- tests/invariants/test_cross_part_imports.py` | exit 0 |
| Quality invariants, after the last edit | `npm test -- tests/quality/test_quality_invariants.py` | exit 0, 8 tests OK |
| Prettier | `npx prettier --check` on the three files | exit 0 |
| ESLint | `npx eslint` on the three files | exit 0 |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors (first run: 4 errors on my `decision:` quotes, which did not start at a sentence of D-543; fixed by quoting whole sentences of D-543; rerun clean) |

Not run: the full gate `npm test` (forbidden for this stage), a full `progression` measurement (not needed; no balance data touched).

## Own-work check

- Requirement most likely unmet: the icon must stay on the tile to the end of the map run, also after a load, and must be absent on the tile in a later run.
- Check: the browser walk below (reload inside the meeting run) for the load part; the test "a map run without a figure shows no archetype icon on any tile" for the later-run part, at the level of the picture's data.
- Result: the reload part passed in the browser; the later-run part is covered at data level only, not in the browser (see Walk).

## Design choices

- The figure is read from `run.figure` (the map run's own field, saved with the run; D-543 says the Understanding no longer tells where the figure stood). The Understanding is not read.
- The icon is a separate field `archetype` on `PictureTile`, parallel to `campfire`, rather than an entry in `icons`, because `icons` is typed as resource icons (with `resource` and `dimmed`). Rejected: widening `PictureIcon` to a union (more churn for the same render). Cost if wrong: none known; the drawing is the only consumer.
- Placement: the icon takes the place after the campfire's, so the square of the tile's icons is one list in the order resources, campfire, archetype. Rejected: a fixed corner (would not follow the rule "beside the resources' and campfire's icons, none overlapping").

## Walk (src/browser, playwright-cli on `npm run local`, account made with a made-up `example.test` address)

Walk plan and verdicts:

1. Discovery of the craftsman on Zbocze entrance at minute 20 (state composed by `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-21-compose-zbocze.mjs`, sent by the ordinary `PUT /api/saved-game`; the run stops at the discovery). Verdict: pass. The entrance tile (0,0) shows, in DOM order, `wood-stick.svg`, `herbs-bundle.svg`, `anvil.svg`; the anvil is last, class `icon` (not `dimmed`). Evidence: `executor-21-dom-after-discovery.txt`.
2. Colour of the icon: the mask's background is `rgb(251, 244, 234)`, equal to the computed `--text-strong` (`#fbf4ea`); the tile's group has opacity 1. Verdict: pass.
3. Visual check: screenshots `executor-21-discovery-screen (a screenshot of the discovery screen, kept only in the working record)` (discovery window open, dims the page) and `executor-21-map-screen (a screenshot of the map screen, kept only in the working record)` (after dismissing the tutorial; the anvil is visible on the drawing in the "Rysunek mapy" panel). Verdict: pass, at the small size of the drawing. The screenshots are evidence in the report directory, not shown to the human.
4. Reload inside the meeting run (minute 20, paused): the anvil stays on the entrance tile. Verdict: pass. Evidence: `executor-21-dom-after-reload.txt`.
5. Later run on Zbocze shows no icon. Verdict: unchecked. I ended the run with "Zakończ" and tried to start a new Zbocze run through the page; the page stayed on the maps screen with a tutorial overlay and I could not reach "Wejdź" in the time spent. The no-figure case is covered by the data-level test and by the rule that `run.figure` is null once the Understanding holds the craftsman (`figureToMeet` in `src/browser/sim/game.ts`).
6. Side observation: the tutorial window "Pomiń / Dalej" blocked clicks on the maps screen; the links responded to script clicks only. Not in this slice's scope; noted for the cycle.

Left to later slices (not walked here): the scene's discovery band release and the craftsman standing beside the mage (slices for D-322 and D-316 requirements, as the plan splits them); the character screen's placement.

## Working copies

- `.runs/executor-21/` (scratch: run outputs, the state document, the send script, the screenshots) — removed before return; the evidence kept under `.runs/task-cycles/spotkanie-rzemieslnika/reports/` as listed above.
- `.playwright-cli/` (Playwright session files, in the worktree root) — removed.
- Local game started with `npm run local` — stopped with `npm run local:stop` ("Local starts stopped: 1"); browser closed with `playwright-cli close`.

## Other places that state what changed

- Search: `git ls-files -- ':!.the-way'` with `rg` for "rysunku mapy", "terrain-drawing", "campfire's icon" and the icon rule of the styleguide (`guidelines/styleguide-browser-view.md`, "No value in place of a design token", which already says that icons on the map drawing stand in `text-strong`). The styleguide text already covers the icon class of the drawing; no count, name, list or path changed, so nothing else is stated differently. Result: none needing change.
- No file outside the change states the new icon; the foundation entries (D-543, D-512, D-446) stand ahead of the code and were not edited.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/ui_check.md`, `.the-way/task-cycle/change/walkthrough.md`, `.the-way/task-cycle/change/slice.md` — read whole; required by the method.
- `.claude/skills/loop2-play/SKILL.md` — sections "Start the game", "Operate the game with Playwright CLI", "Compose a game state", "End the check" — as the handoff names.
- `tests/sim/archetype-meeting.test.mjs` (lines 1-60, read to learn how a meeting is composed) and `tests/sim/program-fixture.mjs` (imported by the compose script) — to build the state.
- `src/browser/sim/types.ts` (`ArchetypeFigure`, `run.figure`), `src/browser/sim/data/archetypes.ts` (icon names), `src/browser/sim/game.ts` (`figureToMeet`, `canSendMap`) — to learn where the figure lives.
- `foundations/decisions.md` D-543 read whole; D-512 and D-446 read in part (the decision headings, Scope, Verification and Rationale lines as printed by `sed`, lines cut at 600 characters for D-446).

## Unread material

- `guidelines/styleguide-browser-view.md` lines 913-1763 (the handoff names the file; I read lines 1-912, which cover the roles, the tokens, the contrast and the states, and stopped at the section on two layouts). The rules there about the map screen (`The screen Mapy`) were not read.
- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` — read whole (AGENTS.md read whole).
- `.the-way/task-cycle/change/slice.md` — read whole.
- The task passages (`task.md` lines) — read as printed in the handoff only; the plan's section as given.

## Searches not found or unclear

- None for the code. Unclear: whether the figure should be drawn on a tile revealed in a load in a later run of the same map (the handoff's words "later runs show nothing" read against a state with `run.figure` null; covered by data only).
