# Executor report — Slice 13 of the cycle `sciany-drabiny`

**Status:** done with concerns

**One-line note:** the three walls and the bear's starting numbers are in the data, the tests the slice names pass, and the running game shows the walls in the catalog and on their cards; the concerns are that the ordering "each wall harder than its opener" (D-448) is checked by hand only, and that the completion texts, the bear in combat and a completed run were not walked.

**Commits** (branch `task/sciany-drabiny`, base `9e44840a`; nothing pushed to the task's branch):
- `aeb46478` — feat: the three walls and the bear's numbers, with the tests (6 files, +111 −16)
- `fb81634a` — test: docstring of `tests/invariants/test_map_run_tiles.py` names the solved maps its driver holds (1 file, +3 −3)

**Worktree:** clean after the commits.

## Files changed

| File | Added | Removed | What changed |
|---|---|---|---|
| `src/browser/sim/data/maps.ts` | 73 | 0 | Three whole-map rows with a comment each: `forestClearcut` (after `forestDeep4`), `wastelandDen` (after `wasteland`), `slopeRidge` (after `slope`) |
| `src/browser/sim/data/creatures.ts` | 4 | 2 | `CREATURES.bear`: health 120 → 70, strike 20 → 12, with a comment |
| `tests/sim/data.test.mjs` | 17 | 3 | Regions and order of the 15 maps; openers of the three walls; the D-438 quotation in the Las — matecznik test replaced by D-438's sentence as row 1 left it; the bear test at 70 and 12 |
| `tests/sim/shield.test.mjs` | 6 | 6 | The reduction-3 example moves from the bear (20 → 17) to the wolf (7 → 4, health 96); header comment no longer names the bear |
| `tests/invariants/test_content_identifiers.py` | 3 | 0 | Three map entries in `ENTRIES` |
| `tests/invariants/test_map_run_tiles.py` | 13 | 1 | Stocks of the three walls; the driver's solved list gains `forestDeep4`, `wasteland`, `slope`; docstring (second commit) |

## Choices made

- **`forestClearcut` ("Las — wyręb")**: no `renewMinutes` on any of its four resources (stick, berry, moss, fiber); attacker wolf at 0.014 per minute with 100 minutes of quiet (the numbers of Las — głębiej IV); condition streak 780 and six defeated wolves. Rejected: the same numbers as Las — głębiej IV, because that is not harder than its opener (D-448).
- **`wastelandDen` ("Pustkowie — legowisko")**: condition is a streak of 240 alone, no defeated attacks; attacker the bear at 0.02 per minute with 60 minutes of quiet (more frequent than on Las — matecznik, as Choice 2.2 a says); no `recordCreature` (Choice C22); `carryIn: 10` kept from Pustkowie, the region's cap; berry is its only resource. Rejected: adding a cap of 0, since the wall's frost and hunger rules do not need it.
- **`slopeRidge` ("Zbocze — grań")**: ambient temperature 0 for frost; stick (density 0.2, stock 4) and berry only; attacker wolf at 0.006 with 200 minutes of quiet; condition streak 540. Rejected: keeping mushroom, which broke `tests/sim/catalog-maps.test.mjs` (only Las — wataha, Zbocze and Las — jar may hold mushroom or herb); the wall has no stone, so no club is made there.
- **`forestLair`**: unchanged. It already has `carryIn: 0`; that the gear enters with it is the existing rule (D-187), which I did not re-walk with gear on the character.
- **Test setup in `test_map_run_tiles.py`**: the driver's solved list gained the three openers, the only way the driver can send to the walls. Stocks and expected tiles are unchanged in kind. Cost if wrong: the driver would send to a map the game does not yet open; the check would then fail, as it did before this change.
- **Invariant tests seen failing**: `test_content_identifiers.py` was run with one wall entry removed (failure, below), then restored.

## Own-work check

Requirements of the slice (task passages 4, 5, 9.1 and the rows of Settlements 9 and 10), each against what I checked:

1. **Each wall opened by its map, in its region, in D-466's place.** Check: `tests/sim/data.test.mjs` (order, regions, openers) passes; in the walk, the three walls are absent from the catalog while their openers are unsolved and present, in their regions, once they are solved. **Met.**
2. **Each wall harder than the map that opens it (D-448, task 4).** Check: hand comparison of the numbers, not a balance measurement (none is this slice's; Slices 14 to 16 tune). Wyręb: 780 minutes and six wolves against 720 and five — harder by the numbers. Legowisko: 240 minutes plus the bear against 196 minutes with no attacks — harder by the numbers. Grań: 540 minutes and a wolf with no stone condition against Zbocze's 480 minutes plus ten stones — **not clearly harder by the numbers; the measure would decide, and it has not been run.** **Unverified; concern.**
3. **Wyręb's resources do not renew.** Check: its card in the walk shows "nie odnawia się" for stick, berry, moss and fiber. **Met.**
4. **Legowisko: solved by a streak alone, the bear its attacker, no record creature.** Check: data test and card (condition "240 minut bez utraty zdrowia…" only; "Czyha: niedźwiedź · 70 zdrowia · cios 12"; no record line). **Met.**
5. **Bear at 70 health and strike 12.** Check: `tests/sim/data.test.mjs` bear test passes; the Legowisko and Las — matecznik cards show "niedźwiedź · 70 zdrowia · cios 12". **Met.**
6. **Matecznik keeps entry cap 0.** Check: `tests/sim/gear-state.test.mjs` passes; its card shows "wnosisz najwyżej 0". **Met for the cap; the gear letting in is not re-walked.**
7. **Choice C21: no entry holds a tuned bear number in the shield example.** Check: `tests/sim/shield.test.mjs` passes with the wolf; the bear's numbers still stand in two test comments and one constant named below. **Met for the shield; named places remain.**
8. **Each wall has its solving sentence, a short goal sentence, a hand-written completion text and a comment (Settlements row 9).** Check: data present and read on the cards (solving sentence, goal sentence); completion text **not seen**, since no run was completed. Comments are in the data. **Partly met.**
9. **Invariant bite.** `test_content_identifiers.py` with `forestClearcut` removed: exit 1 (tripwire: "the data gives the map 'forestClearcut' … which ENTRIES … does not hold"); restored: exit 0.
10. **Failing runs that later passed, both runs.** `tests/sim/catalog-maps.test.mjs`: exit 1 ("slopeRidge holds a mushroom, which only the three maps of the task hold"), then exit 0 after the mushroom was removed from `slopeRidge`. `tests/invariants/test_map_run_tiles.py`: exit 1 (four failures, "the driver exited 1: Error: send: map forestClearcut is not available"), then exit 0 after the three openers entered the driver's solved list.

## Walk (`.the-way/task-cycle/change/walkthrough.md`)

**Does the change alter what a user sees?** Yes: three walls in the catalog of the screen Mapy, their cards, and the bear's numbers on the cards of Las — matecznik and Pustkowie — legowisko.

**Way to the product:** `npm run local` (started in the background; `Local game: https://127.0.0.1:65515`), `playwright-cli` 0.1.22 with the local certificate setting from `.playwright/cli.config.json`, the account made through the login card with the made-up address `walk13@example.test`. The state was composed by a copy of `.claude/skills/loop2-play/compose-state.mjs` with a `solvedMaps` list added (a walk aid, not a state reached by play), and sent by the page's own `PUT /api/saved-game` (revision 1, then 2 and 3).

**Plan of cases and verdicts** (the layer that decides is the running page read through its snapshot, unless stated):

| Case | By what | Verdict |
|---|---|---|
| 1. Catalog with openers unsolved (Las — głębiej IV, Pustkowie, Zbocze not solved) | Mapy snapshot after the revision-2 save | Pass: none of the three walls is listed; Las shows 6 of 10, Zbocze 0 of 2, Pustkowie 0 of 3 |
| 2. Catalog with openers solved | Mapy snapshot and screenshot | Pass: "Las — wyręb" in Las (13 h · 6 do pokonania · bez ognia 33 min); "Zbocze — grań" in Zbocze (9 h · bez ognia 27 min · krok 8 min); "Pustkowie — legowisko" in Pustkowie (4 h · wnosisz 10 · bez ognia 31 min) |
| 3. Card of "Las — wyręb" | Snapshot | Pass: goal "Trzynaście godzin bez zmiany programu i sześć pokonanych wilków."; "Żąda" 780 minut…; "Czyha": wilk · 24 zdrowia · cios 7; "Leży tu": patyk ≈18 z 25, jagoda, mech, włókno, each "nie odnawia się" |
| 4. Card of "Pustkowie — legowisko" | Snapshot | Pass: goal "Cztery godziny bez jednej zmiany programu, na mrozie, z niedźwiedziem w legowisku."; "Żąda" 240 minut bez utraty zdrowia…; "Czyha": niedźwiedź · 70 zdrowia · cios 12, 2 % na minutę, 60 min spokoju; no record line |
| 5. Card of "Zbocze — grań" | Snapshot | Pass: goal "Dziewięć godzin bez jednej zmiany programu, na mrozie i z rzadkimi patykami."; "Czyha": wilk; "Leży tu": patyk and jagoda only |
| 6. Card of "Las — matecznik" | Snapshot | Pass for the bear (niedźwiedź · 70 zdrowia · cios 12) and the cap ("wnosisz najwyżej 0"); gear entering with the character not checked |
| 7. Completion texts of the three walls | — | Not checked: a completion needs hours of game time (a run of 4 to 13 hours); the text is in the data and in no test beyond the data's own |
| 8. Wall of "Podmuch" — does the card name the spell? | Snapshot text of the legowisko card | Observation, not a failure: the card says the streak and the bear, not Podmuch. The plan names Podmuch as the wall's question in its comment; the task's short sentence does not name it. Left to the human |
| 9. Bear's numbers in a live fight | — | Not checked: no combat run was made; the numbers are read from the cards and the data test |
| 10. Side observation | Console | No error line: `playwright-cli console error` reported "Total messages: 0" after the card walk |

**What I did not check:** completion texts and the completion window of the three walls; the bear fighting in a run (its numbers are checked on the cards only); the solving of any wall; gear entering Las — matecznik; the screens of the other views (`Co daje`, `Postęp`) for the walls; the phone layout. The reason for each is the cost of a whole run in game time; none of them was judged unnecessary.

**Requirements left to a later slice:** the balance tuning (Slices 14 to 16), the view tests named by the plan (Slices 26a, 26b, 27a, 27b, 28), the skill `loop2-balance` list of maps (Slice 14).

**Screenshot:** the catalog with the three walls open (`mapy-walls.png`) was inspected: no text crosses a border, the wall rows carry their icons. It is published, by the route D-418 and D-419 settle, to the public repository `mariusznazar/screenshots`, branch `loop2/sciany-drabiny`, commit `afb5b602adc82f9c3c3a2c8168eabbffb5b5d81d`:

![Catalog of the screen Mapy with the three walls open](https://github.com/mariusznazar/screenshots/blob/afb5b602adc82f9c3c3a2c8168eabbffb5b5d81d/loop2/sciany-drabiny/mapy-walls.png?raw=true)

(This publishes the screenshot of a made-up account at `example.test`; it shows no real address, password or token.)

## Checks

Each command run from `the task's worktree`:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/data.test.mjs` | 0 | 66 pass (also 0 after the final formatting fix) |
| `npm test -- tests/sim/shield.test.mjs` | 0 | 11 pass |
| `npm test -- tests/sim/catalog-maps.test.mjs` | 1, then 0 | first run 1 fail (mushroom on `slopeRidge`); after removing mushroom, 3 pass |
| `npm test -- tests/sim/map-card.test.mjs` | 0 | 11 pass |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 OK; with `forestClearcut` removed, 1 (tripwire fails); restored, 0 |
| `npm test -- tests/invariants/test_map_run_tiles.py` | 1, then 0 | first run 4 failures ("map forestClearcut is not available"); after the solved-list change, 6 OK; again 0 after the docstring commit |
| `npm test -- tests/invariants/test_map_run_layout.py` | 0 | 3 OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 5 errors, all "the quotation stands in no binding sentence of `D-188`" at `tests/view/end-window.test.mjs:634`, `tests/view/maps-screen.test.mjs:976`, `tests/view/run-header.test.mjs:383`, `tests/view/trip.test.mjs:157` and `:158`. Left to Slices 5, 21b, 21c and 28 by the handoff. None for D-438 |

Checks outside the slice's list that the change plausibly reaches (all exit 0): `npm test -- tests/sim/loot.test.mjs` (13 pass); `tests/sim/catalog-loot-weapons.test.mjs` (10 pass); `tests/sim/gear-state.test.mjs` (13 pass); `tests/sim/saved-game.test.mjs` (67 pass); `tests/sim/saved-game-suppression.test.mjs` (5 pass); `tests/sim/fox.test.mjs` (4 pass); `tests/balance/check-map.test.mjs` (8 pass); `tests/balance/agreement.test.mjs` (21 pass); `tests/invariants/test_balance_instrument_file_writes.py` (3 OK).

Style checks on the edited files (exit 0): `npx prettier --check` on the four TypeScript and JavaScript files (the first run flagged one long line in `maps.ts`, fixed); `.runs/quality-venv/Scripts/ruff.exe format --check --config ruff.toml` on the two Python files; `npx eslint` on the four TypeScript and JavaScript files.

**Not run:** `tests/view/*` (in particular the six files the plan says stay failing, `map-catalog`, `catalog-lines`, `maps-record`, `map-lines`, `end-window-lines`, `maps-screen`); the full `npm test` (forbidden to this slice); the quality and deploy tests. Nothing in the named checks was left unrun.

## Other places that state what changed

- `tests/sim/loot.test.mjs:225` — comment "The club of 12 damage and 20 blows beats the bear's 120 health in 10 strikes; the bear's 20 damage a turn". States the old bear numbers. Outside my Change: named, not changed. The test itself passes.
- `tests/view/judging-cache-record.test.mjs:16-17` — its own constant `BEAR = { health: 120, strikeDamage: 20 }` with the comment "the bear of Las — matecznik: 120 and 20", also used at lines 154-155, 215, 223, 394, 402 and 498-502. The numbers are the test's own, not read from the data. Outside my Change: named, not changed.
- `tests/view/catalog-lines.test.mjs:129`, `:501`, `:505` — "niedźwiedź: 24 ze 120" and "niedźwiedź: 0 ze 120". This is one of the view tests the plan says stays failing until Slice 26b; not run by me. Named, not changed.
- `tests/invariants/test_map_run_tiles.py` docstring — before my change it said the solved maps include "Pustkowie and Martwa strefa", which the driver never held; corrected in `fb81634a`, which is in my Change.
- Foundation: D-438 has no exception paragraph left, and the verifications of D-144 and D-478 already name the wolf for the shield example (checked by grep and reading their verification lines). No foundation file was changed by me.
- `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md` list the game's maps; they gain the walls in Slice 14, not here.

## Unread material

- `foundations/decisions.md` D-448 (6298-6314), D-24 (5773-5818), D-136 (6098-6134), D-132 (5955-6017), D-327 (11100-11150) and D-440 (13485-13534): not read. D-448 matters for the "harder than the opener" concern above. D-144 and D-478 read only by their verification lines.
- `foundations/glossary.md:302-307` (wall), `foundations/invariants.md:236-247` (content-identifiers), `foundations/part_map.md:34-66` (simulation): not read. The invariant's own docstring in `tests/invariants/test_content_identifiers.py` was read.
- `.runs/task-cycles/sciany-drabiny/task.md` and `plan.md`: only the passages copied in the handoff were used; the files were not opened. `cycle.md` not read, as the handoff forbids.
- The Slice 11 and 12 reports: not read.
- `guidelines/coding-simulation-module.md`: not read (not named by the handoff's Read list).
- Read in full: the handoff, `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md` (in parts), `.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`; `foundations/decisions.md` D-466 and D-438.

## Searches not found or unclear

- Whether the legowisko card names Podmuch: searched in the card's text; not found (the card says only the streak and the bear). Stated as an observation above; not a failure of the stated requirement, which the task's short sentence does not require.
- Whether `tests/view/*` expected-failing files now fail as planned: not run, so not known.
- None of the checks named by the slice failed after the final commit.

## Working copies

- `.runs/executor-13/` — logs of the checks, the composer copy `compose-walls.mjs` and the send builder `make-send.mjs`. Removed with `rm -rf` by its full path; checked afterwards, it no longer exists. The check results are in the table above.
- `.playwright-cli/` — the composed `state.json`, the send file `send-state.js`, the screenshot `mapy-walls.png` and the CLI's snapshot files. Removed before return; the screenshot lives in the screenshots repository.
- `.runs/screenshots/` — the clone of `mariusznazar/screenshots` used for the push. Removed before return.
- `.runs/local-start/` — the local game's database, made by `npm run local` (a product output, not my copy). It stays; `npm run local:stop` ended the start.

## Probe

None: no finding needed a probe input or command beyond the checks above.
