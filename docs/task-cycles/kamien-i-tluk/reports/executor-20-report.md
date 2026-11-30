# Report of executor 20 (Slice 20, Zbocze and Las — jar in the game's maps)

**Status:** done with concerns (the concerns are three view tests the new maps make fail that the plan gives to no slice, and one more reach; see "Problems").

**Commit:** `77ab16e1` on `task/kamien-i-tluk` (base `93aa6a0c`). One commit, files added by path.

## Files changed

| File | Added / removed |
|---|---|
| `src/browser/sim/data/maps.ts` | +45 / -1 |
| `tests/sim/data.test.mjs` | +20 / -5 |
| `tests/invariants/test_map_run_tiles.py` | +12 / -1 (reach, see below) |
| `tests/invariants/test_content_identifiers.py` | +2 / -0 (reach, see below) |

(4 files, +79 / -7 in all.)

## What the change is

- `REGIONS` is `["Las", "Zbocze"]`.
- Row `slope` ("Zbocze", region "Zbocze"): stands right after `forestDeep4` and before `forestLair`; opened by `forestDeep`; 5 × 5, entrance `null`, 7 °C, step 8; resources stone 0.3 · 15 (no renewal), stick 0.5 · 8 · 40, berry 0.4 · 6 · 50 in that order; wolf 0.004 after 240; `solving: { streak: 480, backpackItem: { item: "stone", count: 10 } }`; sentences of Q9 point 1: "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 10 kamieni w plecaku w chwili rozwiązania", "Osiem godzin bez jednej zmiany programu, z dziesięcioma kamieniami w plecaku.", "Zbocze rozwiązane".
- Row `forestRavine` ("Las — jar", region "Las"): stands right after `forestLair`; opened by `forestPack`; 5 × 5, entrance `null`, 7 °C, step 5; the four resources of Las with the numbers of Las; fox 0.015 after 90; `solving: { streak: 540, defeatedAttacks: 5 }`; sentences "540 minut … oraz pięć pokonanych napaści lisa", "Dziewięć godzin bez zmiany programu i pięć pokonanych lisów.", "Las — jar rozwiązany". No `carryIn`/`recordCreature` (the task gives none).
- `tests/sim/data.test.mjs`: the case of the regions (Zbocze → "Zbocze", jar → "Las"), the case of the order (D-466: `…, forestDeep4, slope, forestLair, forestRavine`; each opener before its map), the case of the openers (`forestDeep` opens `forestPack`, `forestDeep2`, `slope`; `forestPack` opens `forestLair`, `forestRavine`; the three new/last maps open none). The case "each map's solving condition holds a requirement, each a whole number above zero" read `value > 0` on each kind and failed on `backpackItem` (an object, Slice 17's field); it now reads `value.count` for that kind and checks that its item is in `ITEMS` (cause: the field of Slice 17, a change the task makes).
- No test expects the other numbers of the two maps (D-449).

## Checks (command and exit code)

Test-first: with `maps.ts` stashed (the old data) and the new test file, `npm test -- tests/sim/data.test.mjs` exit 1, 3 failing: the region case, the order case, the openers case (for the expected reason: the rows missing). With the data: exit 0 (59 pass) — after the repair of the solving-requirement case above (first green attempt had 1 fail on that case: `map slope solving backpackItem = [object Object]`, exit 1; fixed; rerun exit 0).

- `npm test -- tests/sim/data.test.mjs` exit 0
- `npm test -- tests/sim/discovery.test.mjs` exit 0 (invariant `first-exploration-discovery`; its test loops over `Object.keys(MAPS)`, so it ran on both new maps)
- `npm test -- tests/invariants/test_map_run_tiles.py` exit 1 first (`test_tripwire_every_map_and_resource_is_written_out`: "the data gives the game map 'slope', which MAP_RESOURCES … does not hold"), exit 0 after the two maps were written out in `MAP_RESOURCES` (6 tests OK; the map run starts are driven on both new maps)
- `npm test -- tests/invariants/test_content_identifiers.py` exit 1 first (tripwire: "the data gives the map 'slope' …"), exit 0 after (5 tests OK)
- `npm test -- tests/sim/held-items.test.mjs` exit 0
- `npm test -- tests/sim/completion.test.mjs` exit 0
- `npm test -- tests/sim/rules.test.mjs` exit 0
- every other `tests/sim/*.test.mjs` (50 files, 81 runs in all with the invariants below) exit 0
- the other simulation-part invariants run on their own: `test_map_run_layout`, `test_exploring_reveal`, `test_map_run_repeatability`, `test_simulation_isolation`, `test_simulation_inputs`, `test_streak_program_change`, `test_restart_seed`, `test_player_map_run_pace`, `test_walk_feasibility`, `test_move_reach`, `test_walk_target`, `test_character_team`, `test_action_in_progress`, `test_simulation_type_check`, `test_minute_span_split`, `test_program_closed_lists`, `test_program_rule_pick`, `test_program_world_reference`, `test_saved_program_edit`, `test_copy_save`, `test_simulation_randomness` all exit 0
- `npm run typecheck` exit 0
- `npx eslint` on `maps.ts` and `data.test.mjs` exit 0; `npx prettier --check` on both exit 0
- `ruff check` and `ruff format --check` (`.runs/quality-venv`, `ruff.toml`) on the two Python tests exit 0
- not run: `npm test` (the full gate; not mine), `foundation_check.py` and `check_instructions.py` (parts of the full gate; no foundation file changed).

## Own-work check

- Requirement most likely not met: the new maps are playable by the simulation — their tiles hold only resources of their lists, Zbocze has stone, the jar's fox attacks from minute 91 (the cooldown 90), the solving requirement of Zbocze reads the stone in the backpack.
- Check: `.runs/executor-20/check.mjs` (a one-off script on the built `dist`, 30 seeds, a program "Zawsze → Wędruj", 600 minutes each) — Zbocze: 229 of 750 tiles hold stone (30.5 %, as density 0.3), no foreign resource, `solvingRequirements` gives `[streak 0/480, backpackItem stone 0/10]`; jar: no stone, no foreign resource, 27 fox attacks, the first at minute 91, `solvingRequirements` gives `[streak 0/540, defeatedAttacks 0/5]`. On Zbocze that program met no wolf in 600 minutes of 30 seeds (the program dies or the 240-minute cooldown leaves ≈ 360 minutes at 0.004; it proves nothing either way; the wolf's attack mechanism is that of Las — głębiej). The script's "entrances" count read a field that does not exist (a flaw of the script, not of the data) and is not a result.

## Walkthrough

The change adds two rows of data; no view of this slice shows them yet (the views are Slices 21, 22 and later), so no screen, API answer or command alters in a way a user sees in this slice. A map of the data is reachable in the running game only through the catalog, which these slices leave failing as the plan says. I walked nothing in a browser.

## Failing view tests after the new maps (measured on the base `93aa6a0c`, in a worktree of the base with `.the-way` and a `node_modules` junction, removed since)

All 83 files of `tests/view/` ran after the change; 11 fail. Result on the base for each:

| Test file | Base | After | Cause |
|---|---|---|---|
| `tests/view/map-lines.test.mjs` | pass | fail | the list of maps now holds `slope` and `forestRavine` (planned: Slice 21) |
| `tests/view/catalog-lines.test.mjs` (6 cases) | pass | fail | the region's counter, rows, „Postęp” and the rungs' order now count 9 maps (planned: Slice 22) |
| `tests/view/map-catalog.test.mjs` (5 cases) | pass | fail | a second region group, "Las · … z 9", the new rows (planned: Slice 22) |
| `tests/view/end-window-lines.test.mjs` ("the way-on buttons after a completion of Las …") | pass | fail | after a completion of Las — głębiej the buttons now also hold „Otwarte: Zbocze →” (Zbocze is opened by Las — głębiej); the test expects only wataha and głębiej II. **Not given to a slice by the plan.** |
| `tests/view/end-window.test.mjs` ("the buttons stand after the scrolling part …") | pass | fail | the same: got `…, "Otwarte: Las — głębiej II →", "Otwarte: Zbocze →"`. **Not given to a slice.** |
| `tests/view/maps-screen.test.mjs` ("with no map named the catalog holds the open maps alone …") | pass | fail | the counter of the region Las reads "Las · 0 z 9" (the jar is a map of Las), expected "0 z 8". **Not given to a slice.** |
| `tests/view/program-editor.test.mjs` ("the resource lists offer the resources of every map before sending and the run's map's during a run, in order") | pass | fail | the resources of every map now end with `stone` (Zbocze's resource), expected `stick, berry, moss, fiber`. One of three failing cases of the file; the other two fail on the base too. **Not given to a slice.** |
| `tests/view/chronicle.test.mjs` (2 cases) | fail | fail, same cases | fails on the base too (earlier slices; the refill of the empty hand / the fox's slice) — not the slice's |
| `tests/view/combat-line.test.mjs` (1 case) | fail | fail, same | the same |
| `tests/view/gear-words.test.mjs` (2 cases) | fail | fail, same | the same |
| `tests/view/rule-editor.test.mjs` (1 case) | fail | fail, same | the same |
| `tests/view/program-editor.test.mjs`, the other two cases | fail | fail, same | the same |

The four tests of the "not given" rows are failing checks caused by the Goal's data change; I did not repair them (the handoff and Goal say to report each).

## Reaches beyond the handoff's Change list

- `tests/invariants/test_map_run_tiles.py` and `tests/invariants/test_content_identifiers.py`: both hold a tripwire that reads every map of the data and fails until the map is written out in the test's list. They passed on the base and failed after the new maps, so I added `slope` and `forestRavine` to `MAP_RESOURCES` (with the stock of each resource, in the list's order) and to `ENTRIES` (identifier and name), and the docstring of the first now names Zbocze and the jar among the maps whose prerequisites its input opens. No expected number of the other tests of the files changed. `map-run-tiles` is a changed invariant test (a tripwire list, no change of the sentence); I saw it fail first (above) and then pass.
- Read beyond the *Read*: `src/browser/sim/run.ts` (the signatures `newMapRun`, `stepMinute`, `solvingRequirements`) for the own-work check; `tests/sim/discovery.test.mjs` (to confirm the invariant's test runs on every map); `tests/sim/fox.test.mjs` head; `tests/invariants/test_map_run_tiles.py` and `test_content_identifiers.py` whole.

## Choices

- Resource order on Zbocze: stone, stick, berry, as the Goal lists them (the order of the data is part of the layout contract, D-24's comment in `MapDef`); another order would give other layouts and nothing in the task fixes it. Cost if wrong: one reorder in the row and the layouts of its seeds change.
- `recordCreature` left out of both maps (the task gives none; only the lair has one, D-440).
- The solving-requirement case of `data.test.mjs` was repaired in place (reads `count` of `backpackItem`) instead of a case of its own; rejected: a separate case, since the existing one already says "each a whole number above zero".

## Problems as observed

- Four view tests (rows "Not given to a slice") fail by the new maps with no slice in the plan to repair them. Evidence: the table above, each with the base result. Cause verified from the failure texts (the new map in a list or a count). The orchestrator should give them to Slice 21 or 22 or another slice.
- A wolf attack on Zbocze was not observed in my one-off run (see the own-work check); not a failure, only a check that said nothing.

## Working copies

- `.runs/executor-20/base` (a worktree of `93aa6a0c` with `.the-way` initialised and a `node_modules` junction): removed (junction removed first, `git worktree remove --force`, `git worktree prune`; `node_modules` of the main worktree intact).
- Kept in `.runs/executor-20/` (ignored files, not working copies): logs of the runs (`results.txt`, `view-results.txt`, `view-fail-*.txt`, `base-*.txt`), the scripts `run.sh`, `view.sh`, `check.mjs`.

## Unread material

none. (The handoff's `foundations/decisions.md` ranges were read by the ranges given; D-136 was read from its heading up to the start of its verification, not to its end — lines 6040-6061, the rest of its "violates"/"complies" lines and rationale unread; the `task-frozen.md` passages came word for word in the handoff and the file itself was not opened.)

## Searches not found or unclear

none.
