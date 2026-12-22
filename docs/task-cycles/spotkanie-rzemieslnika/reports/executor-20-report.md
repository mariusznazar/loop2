# Report: executor of slice 20 (exploring meets the craftsman on Zbocze)

- **Status:** done with concerns (one: the sentence of D-464 below no longer holds for a rung of Zbocze)
- **Commit:** 876b71be `feat: :sparkles: meet the craftsman where a manual map run of Zbocze reveals its entrance`, on base 21ea667d; not pushed.
- **Files** (added/removed):
  - `src/browser/sim/data/maps.ts` 18/5: `MapDef.figure?: { archetype; at: "entrance" }`, the row of `slope` places the craftsman, `composeRung` leaves the figure out, `RungRow.figure?: never`.
  - `src/browser/sim/game.ts` 20/0: `figureToMeet`, passed to `newMapRun` in `startRun` (a send and a restart).
  - `src/browser/sim/understanding.ts` 29/6: `meetings` in `happened` (after „Eksploruj” and „Wyczuj”), `newlyRevealed` fills `archetypes`.
  - `tests/sim/archetype-meeting.test.mjs` 233/0 (new, 10 cases).
  - `tests/sim/understanding-order.test.mjs` 23/14: six lists; the held Understanding has the mage alone of the archetypes, the first case's minute is an exploration that reveals the figure's tile.

## Checks

| Command | Exit |
|---|---|
| `npm run build` then `node --test tests/sim/archetype-meeting.test.mjs tests/sim/understanding-order.test.mjs`, tests written, no product code | 1: 8 fail (7 of the meeting, and the order case "in all six lists": `precondition: the minute reveals a thing of archetypes`) |
| the same after the code | 1: 1 fail, the saved-run case, a fault of the test (it saved a state with no save time); fixed with `withSaveTime`, then `node --test tests/sim/archetype-meeting.test.mjs` 0 |
| `npm test -- tests/sim/understanding-order.test.mjs` with `understanding.ts` broken to put the revealed archetypes before the held ones | 1: `archetypes keeps the things before and their order` |
| the same, restored | 0 |
| `npm test -- tests/sim/archetype-meeting.test.mjs` | 0 (10/10) |
| `npm test -- tests/sim/understanding-order.test.mjs` | 0 (6/6) |
| `npm test -- tests/sim/discovery.test.mjs` | 0 (67/67) |
| `npm test -- tests/sim/data.test.mjs` | 0 (66/66) |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 (79/79) |
| `npm test -- tests/balance/engine.test.mjs` | 0 (11/11) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npx prettier --check` and `npx eslint` on the five files | 0, 0 |

Not run, by the handoff's limits: the full `npm test` and a `progression` measurement. StrykerJS is the reviewer's.

The case "a map run begun with the craftsman known" and the judging case passed before the code: they guard behaviour that must not appear. The loop case failed before the code only because its own setup had not solved Zbocze; corrected, it too guards behaviour that must not appear.

## Own-work check

The requirement most likely missed: "a later run does not" carry the figure, including a restart of the very map run of the meeting. The case "a map run begun with the craftsman known..." restarts it and sends anew: no figure, no discovery, no stop. Passed; the walk showed the same on a second send.

## Walk

System Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at https://127.0.0.1:61856, page 1280x720. State composed with the simulation and sent by the save request: a new game with forestEdge, forest and forestDeep solved, one mage „Agent”, the program „Zawsze → Eksploruj”, pace 4x.

| Case | By what | Verdict |
|---|---|---|
| A map run of Zbocze runs and stops at minute 20, when the entrance is explored | screen of the map run | ok: „Minuta 20 (pauza)”, still 20 after 1.5 s |
| The band names the meeting after „Odkryto: …” and before „W regułach…”, with no word of a program rule | band text | ok: „Odkryto: Idź, Zbierz, Obchód, Wyczuj, Patyk, drzewo umiejętności … Wyczucie. Poznano: rzemieślnik. W regułach można teraz sprawdzić: Tu leży mniej niż … szt., Zapas poniżej … szt.” |
| The chronicle holds the same text as one entry of minute 20 | tab „Kronika” | ok |
| „Wznów” goes on; a reload brings the run back | screen | ok: ran on to minute 34, paused there (the chronicle of the later run shows cold at that minute; the stop of the first run at 34 I did not read for its cause), reload gave „Minuta 34 (pauza)”, no refusal of the save |
| The next map run of Zbocze meets nobody | second send after „Zakończ” | ok: its stop at minute 20 reads „Odkryto: Grzyb, Zioło.”, no „Poznano”, none in its chronicle up to minute 45 |
| The screen Wiedza shows no archetype | screen Wiedza | ok |
| Side observation | console, screenshot | no error and no warning; the band, the hint „Odkrycie” and the scene draw; nobody but the mage stands on the scene |

Not checked: the phone layout (no view code changed here; the band is slice 19's); the meeting by „Zwiad” and by „Wyczuj” in the browser (covered by tests); the end-of-run window at a meeting.

Left to later slices, as the *Goal* says: the icon on the tile (21), the plaque of the scene and the craftsman standing on it (22, 23), the pick of the archetype at the creation of a character (24).

Screenshot, pushed to the branch `loop2/spotkanie-rzemieslnika` of the screenshots repository:

![Zbocze, minuta 20: pasek odkrycia z „Poznano: rzemieślnik.”](https://github.com/mariusznazar/screenshots/blob/32f0ce3776b76b175153112286675e6f267aabf6/loop2/spotkanie-rzemieslnika/slice-20-meeting.png?raw=true)

## Choices

- The figure's tile is found in `game.ts` with `drawLayout(map, seed).entrance` and passed to the existing option `figure` of `newMapRun`. Rejected: changing that option to take the data's "at the entrance" inside `run.ts` (outside the *Change*). Cost if wrong: the layout is drawn twice at a start; a change of how `newMapRun` picks the entrance must keep the two the same, which the test of the figure on the entrance over 12 seeds catches.
- The figure is data of `MapDef` with `at: "entrance"` as its only value. Rejected: a numbered tile as a second value, which no map needs.
- `composeRung` deletes `figure` from the composed rung. Rejected: `figure: undefined`, which leaves a key on the rung.
- No adaptation of the plan.

## Reaches beyond the dispatch

- `src/browser/sim/layout.ts`, `tests/sim/judging.test.mjs`, `tests/sim/program-fixture.mjs`, `src/browser/sim/loop.ts` (`beginRun`, `startLoop`), `spells.ts` (`sensed`), `saved-game.ts` (the load and the figure), `data/archetypes.ts`, `data/revelations.ts`: to place the figure and to set up the test cases.
- `.claude/skills/loop2-play/SKILL.md`, sections "Show a screenshot to the human", "Save the console and the chronicle", "Check the phone layout", and `ui_check.md`, `walkthrough.md`, `slice.md`: for the walk.

## Working copies

`.playwright-cli/` (state, browser scripts, screenshot), `.runs/executor-20/screenshots` (clone) and `.runs/executor-20-*.txt` (outputs), all under the worktree: removed. Kept: `.runs/checks/executor-20-console.txt` and the database of the local start under `.runs/local-start/`. The local start is stopped and the browser closed.

## Other places that state what changed

Searched tracked files outside `.the-way` for "no event of a game minute", "brings an archetype", "no minute brings", "five lists", "everything else the opener", "rest of the map", "all the rest from", "meets nobody", and for "figure" with "map run" or "archetype". Changed: the two comments of `understanding.ts` and `understanding-order.test.mjs` that said no minute brings an archetype, the two of `maps.ts` that said a rung takes the rest of the map from its opener. Named only, outside the *Change*:

- `foundations/decisions.md:6661` (D-464): a rung "takes all the rest from that map". A rung of Zbocze now leaves the figure out, as D-542 (its *Verification*) asks; D-464's sentence does not name that exception. `tests/sim/data.test.mjs:268` quotes it.

## Unread material

none

## Searches not found or unclear

- D-464 against D-542 on what a rung takes from its opener, as above.
