# Executor report — slice 15 (Mushrooms and herbs lie on Las — wataha, Zbocze and Las — jar)

**Status:** done with concerns

Concerns: (1) the walk case "the mage at „Zbierz” with a mushroom" is unchecked (reason in the walk section); (2) I changed two files outside the slice's *Change* list because their tests failed after my change (see "Other places that state what changed"); (3) the slice's *Checks* do not name those two tests, which is a plan mismatch.

**Commits on `task/katalog-przedmiotow` (worktree `the task's worktree`):**
- `3f810ec1` — the slice: data, test, stryker list.
- `d8c823cd` — the two test expectations that the new resources change (outside the *Change* list, see below).

Base of the slice: `215ba013`.

## Files changed

| File | Added | Removed | Commit |
|---|---|---|---|
| `src/browser/sim/data/maps.ts` | 6 | 0 | 3f810ec1 |
| `stryker.config.json` | 1 | 0 | 3f810ec1 |
| `tests/sim/catalog-maps.test.mjs` (new) | 70 | 0 | 3f810ec1 |
| `tests/invariants/test_map_run_tiles.py` (outside *Change*) | 6 | 0 | d8c823cd |
| `tests/view/program-editor.test.mjs` (outside *Change*) | 10 | 3 | d8c823cd |

## The choices of numbers (D-449 leaves them to this slice)

- Las — wataha (`forestPack`) and Las — jar (`forestRavine`): `mushroom` density 0.4, stock 6, renewal 60 minutes; `herb` density 0.4, stock 6, renewal 60 minutes. Same shape as moss and fiber of Las — głębiej.
- Zbocze (`slope`): `mushroom` density 0.3, stock 5, renewal 60 minutes; `herb` density 0.3, stock 5, renewal 60 minutes. Lower, since the map is a 5 × 5 grid with a step of 8 minutes and already has stone.
- Both resources appended at the end of each list (Choice C18), so the layout of the first four resources is not reordered.
- Rejected: the berry pattern (density 0.4, stock 6, renewal 50) on Zbocze, and a renewal of 40 minutes. Cost if wrong: these are data of the moment under D-449 — a data change and its test, no decision. I did not run the balance instrument (`loop2-balance`), so the earning loop of the three maps is unmeasured with the new resources.
- Test choice: the new test pins the order of the appended resources (the Goal says "appended at the end"); it does not pin the numbers. Its validity checks (density in (0, 1], whole stock and renewal above 0) assert that the data is well-formed, not a value.
- Rejected: a test that quotes a decision line (`decision:`). The break it catches is "a map lies a resource it should not", which the task states; no sentence of a recorded decision is quoted, so no `decision:` line was written. Foundation check was not run (no decision line changed).

## The test first

`npm test -- tests/sim/catalog-maps.test.mjs` before the data change: exit 1. Two tests fail on assertions for the expected reason: "each of the three maps holds a mushroom and an herb…" (`forestPack holds no mushroom`) and "the mushroom and the herb are the last two resources…" (deep-equal: actual `[stick, berry, moss, fiber]`, expected `[…, mushroom, herb]`). One passes on the base: "no other map of the game holds a mushroom or an herb".

After the data change: `npm test -- tests/sim/catalog-maps.test.mjs`, exit 0, 3 pass.

Mutation in my head: removing the mushroom from Las — jar fails the first test; adding a mushroom to Skraj lasu fails the second; swapping mushroom and herb fails the third.

## Checks run (command → exit code, result)

Slice *Checks*:
- `npm test -- tests/sim/catalog-maps.test.mjs` → 1 before the data change (2 expected assertion failures), then 0 (3 pass).
- `npm test -- tests/sim/layout.test.mjs` → 0 (11 pass).
- `npm test -- tests/sim/map-card.test.mjs` → 0 (11 pass).
- `npm test -- tests/invariants/test_map_run_layout.py` → 0 (3 OK).
- `npm test -- tests/invariants/test_map_run_repeatability.py` → 0 (3 OK).
- `npm test -- tests/sim/discovery.test.mjs` → 0 (53 pass).
- `npm test -- tests/view/map-lines.test.mjs` → 0 (18 pass).
- `npm test -- tests/view/scene-picture.test.mjs` → 0 (79 pass).
- `npm test -- tests/quality/test_mutation_test_selection.py` → 0 (1 OK).

Checks of the code I touched, beyond the *Checks* (the data is read by them):
- `npm test -- tests/view/program-editor.test.mjs` → 1 after the data change (fail at line 734, the union of the resources offered before sending: actual `[stick, berry, moss, fiber, mushroom, herb, stone]`); after the first fix → 1 again (fail at line 765, the Zbocze list: actual `[stone, stick, berry, mushroom, herb]`); after the second fix → 0 (66 pass). On the base (`215ba013` versions of the three files, checked out temporarily) → 0 (66 pass).
- `npm test -- tests/invariants/test_map_run_tiles.py` → 1 after the data change (2 fail: `test_tiles_at_each_start`, and `test_tripwire_every_map_and_resource_is_written_out`, which names "the data gives 'forestPack' the resource … not written out"); after the transcription update → 0 (6 OK). On the base → 0 (6 OK).
- `npm test -- tests/quality/test_function_and_file_size.py` → 0 (2 OK). maps.ts stays out of the size report.
- `npm test -- tests/view/maps-screen.test.mjs` → 0 (53 pass).
- `npm test -- tests/sim/data.test.mjs` → 0 (61 pass).
- `npm test -- tests/view/catalog-lines.test.mjs` → 0 (16). `tests/view/map-catalog.test.mjs` → 0 (14). `tests/view/maps-record.test.mjs` → 0 (10). `tests/view/terrain-picture.test.mjs` → 0 (16). `tests/view/end-window.test.mjs` → 0 (14). `tests/view/end-window-lines.test.mjs` → 0 (12). `tests/view/suppressed-pick.test.mjs` → 0 (5). `tests/view/status-row.test.mjs` → 0 (20). `tests/view/judging-cache-gear.test.mjs` → 0 (11).
- `npm test -- tests/sim/rules.test.mjs` → 0 (6). `tests/sim/gear-state.test.mjs` → 0 (12). `tests/sim/spells-actions.test.mjs` → 0 (13). `tests/sim/otulina.test.mjs` → 0 (14). `tests/sim/suppression.test.mjs` → 0 (10). `tests/sim/suppression-effects.test.mjs` → 0 (11). `tests/sim/suppression-reasons.test.mjs` → 0 (10). `tests/sim/saved-game-suppression.test.mjs` → 0 (5).
- `npm test -- tests/invariants/test_walk_feasibility.py` → 0 (3 OK). `test_walk_target.py` → 0 (2 OK). `test_content_identifiers.py` → 0 (5 OK). `test_simulation_inputs.py` → 0 (2 OK). `test_simulation_isolation.py` → 0 (5 OK).
- `npm test -- tests/balance/agreement.test.mjs` → 0 (20). `progression.test.mjs` → 0 (25). `cli.test.mjs` → 0 (31). `overlay.test.mjs` → 0 (6). `pieces.test.mjs` → 0 (10). `trace.test.mjs` → 0 (4).

Not run, with reasons:
- The full `npm test` with no file: forbidden in this cycle (the handoff's limits).
- `python -B .the-way/elements/common/foundation_check.py`: not in my *Checks*; no decision line changed.
- Other sim and view tests not in the list above (e.g. `tests/sim/acceptance.test.mjs`, `tests/sim/reference-programs`-driven tests, `tests/invariants/test_loop2_host_sharing.py`, `tests/view/program-editor` already run): not run; they do not read the three maps' resource lists by my grep, but this is not a full pass.
- Balance instrument (`loop2-balance`): not run (see choices).

## The own-work check (section 3)

- Requirement: the three maps hold both resources, the other maps none, without expecting their numbers (D-449); the card of each of the three shows the two resources as the others; the mage stays at „Zbierz” with them (Goal, row 8).
- Check: the new test (validity and presence, no numbers); the walk below for the cards and the catalog.
- Showed: the test passes; the catalog and the cards show the two resources on the three maps and on no other map. The „Zbierz” case is not checked (see the walk).

## The walk (walkthrough.md; the change alters what a player sees)

Way: `npm run local` on this computer, the local game at `https://127.0.0.1:57739` (port read from its `Local game:` line); Playwright CLI 0.1.22 on this computer (`playwright-cli`, not MCP). Account: `agent15@example.test` (made up) through the login card; the character „Agent”. A saved document was composed by a script of mine that copies the approach of `.claude/skills/loop2-play/compose-state.mjs` with `solvedMaps` set to forestEdge, forest, forestDeep, forestPack, forestRavine and slope, sent through `PUT /api/saved-game` (`200 {"revision":2}`), then the page reloaded. The composed state agrees with the game by construction (skill, "What this start cannot check").

Plan of cases and verdicts:
1. The view „Co daje”: "grzyb 3 mapy" and "zioło 3 mapy" list exactly Las — wataha, Zbocze and Las — jar. Verdict: pass.
2. Card of Las — wataha, section „Leży tu”: grzyb ≈ 10 z 25 kafelków · po 6 · +1 co 60 min; zioło the same. Verdict: pass.
3. Card of Zbocze: grzyb ≈ 8 z 25 · po 5 · +1 co 60 min; zioło ≈ 8 z 25 · po 5 · +1 co 60 min. Verdict: pass.
4. Card of Las — jar: grzyb and zioło ≈ 10 z 25 · po 6 · +1 co 60 min. Verdict: pass.
5. Cards of Skraj lasu, Las — głębiej and Las — matecznik: neither resource. Verdict: pass.
6. The mage at „Zbierz” with a mushroom or herb as the target: **unchecked**. Reason: the composed state has discovered no gathering action; in the rule window of Las — wataha the „Czynność” pick shows only the group „Ruch” with „Eksploruj", so the target field could not be reached. `compose-state.mjs` discovers gathering only with stick and berry. A state that discovers „Zbierz” is needed for this case.
7. Side observation: the login page reported "2 errors" in the console at its first load, before any action. Not examined.
8. Side observation: the „Co daje” view lists only maps that are open or solved, so a new account sees Skraj lasu alone; the three maps appear only after their openers are solved.

The screenshot (ui_check.md): none taken. The verdicts rest on the page text, which the walkthrough names as the basis; a screenshot is the human's to request.

What I did not check: case 6; the phone layout; any mail (not sent, as expected); the Zbierz target of Zbocze and Las — jar; the balance of the earning loop. No requirement of the task is left to a later slice.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` — the method, all whole; `walkthrough.md` and `ui_check.md` because the change alters what a player sees.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-content-data.md` — whole, as the handoff gives.
- `foundations/decisions.md` D-388, D-398, D-449, D-464, D-333 and `foundations/invariants.md` ranges — as the handoff gives.
- `.the-way/elements/decisions/template.md` lines 270–282 — the `decision:` line format, to decide that none is needed.
- `src/browser/sim/data/resources.ts` — to read the identifiers `mushroom` and `herb` (the handoff did not name the file).
- `tests/sim/catalog-food-fire.test.mjs` — header only, to see the header style of a new test.
- `stryker.config.json` — to add the new test file to its list (the mutation-selection test requires it).
- `.claude/skills/loop2-play/SKILL.md` (lines 1–100, 285–352, 477–499) and `compose-state.mjs` — the walk's way and composition; named in AGENTS.md.
- `src/browser/sim/game.ts` (grep for `solvedMaps`) — to find the state field for the composed state.
- `guidelines/...` none beyond the handed three.

## Working copies

- `.runs/executor-15/` — logs, `compose-solved.mjs`, `make-send.mjs`, `send-state.js`, `state-solved.json` — **removed**.
- `.playwright-cli/` in the worktree (the browser's working files) — **removed**.
- `npm run local` stopped with `npm run local:stop` ("Local starts stopped: 1"). Its database under `.runs/local-start/` stays until the next start, as the skill says; this is the product's start output, not a copy of mine, and it is left in place.

## Other places that state what changed

Searched: the foundation (decisions and invariants named above, plus a grep for the resource lists of Las — wataha, Las — jar and Zbocze), the guidelines, `src/`, `tests/` for statements of those three maps' resources.

Changed outside my *Change*:
- `tests/invariants/test_map_run_tiles.py`, `MAP_RESOURCES`, entries `forestPack`, `slope`, `forestRavine`: added `mushroom` and `herb` with stocks 6, 5, 6 — the test's own tripwire fails until its transcription of the data is written out anew (its header says so). Commit `d8c823cd`.
- `tests/view/program-editor.test.mjs`, line 733–734 (the comment and the expected union of offered resources before sending: `[...LAS, "mushroom", "herb", "stone"]`) and line 765 (the Zbocze list: `["stone", "stick", "berry", "mushroom", "herb"]`). Commit `d8c823cd`. Cause: the task's Q2 answer (the three maps lie the two resources), which the test stated as what holds today. Under section 2 this is a test the task expressly changes; I changed it and name the cause here. The orchestrator may send me back if it wants another route.

Named, not changed (still true after the change):
- `src/browser/sim/data/maps.ts:415` — "the map lays no stone, which lies on Zbocze alone" (Pustkowie).
- `tests/sim/reference-programs.mjs:713–717` — "the sticks and berries of Zbocze".
- `tests/view/program-editor.test.mjs:762` — "Zbocze … lists its stone first".
- `foundations/decisions.md` D-388, D-398 and D-449 *Verification* — name the resources of Las, Las — głębiej and Skraj lasu only, and no map's list; unchanged and still true.

No other place states the old resource lists of the three maps.

## Defects left uncorrected

Not applicable: this is a slice, not a fix or correction. Observed beside the work: the console "2 errors" on the login page (section "The walk", item 7), not examined.

## Unread material

- The handoff's *Read* passages of `task.md` (lines 43, 68–73, 166–167) and the foundation row 8 are used as the handoff gives them word for word; I did not open `task.md` or the plan.
- `foundations/part_map.md:34-65` (simulation) — not read.
- `foundations/decisions.md` D-290 and D-318 (row 8's entries) — not read; row 8 text as the handoff gives it.
- `D-464` and `D-333` read; not used beyond their text.

## Searches not found or unclear

- Searched for `tests/sim/catalog-maps.test.mjs`: did not exist; created as the slice's test.
- Unclear: whether the test that pins the appended order needs a `decision:` line. Judged no (the break is the task's requirement, not a decision sentence).
- Unclear: whether `tests/invariants/test_map_run_tiles.py` and `tests/view/program-editor.test.mjs` belong to the slice's *Change*. They are not in the plan's list; they fail after the change, so they are in the slice's failing checks (see Other places).
- Found no other map's resources depending on these three maps beyond the tests listed above.

## Problems as observed

- The slice's *Checks* missed two tests that read the three maps' data (`test_map_run_tiles.py`, `program-editor.test.mjs`); the plan's *Change* missed them too. This is a plan mismatch, small in size (transcriptions), reported here in one line.
- "Co daje" and the map list show only open or solved maps; a player sees the new resources only after reaching the three maps. Expected by design; noted for the walk.
