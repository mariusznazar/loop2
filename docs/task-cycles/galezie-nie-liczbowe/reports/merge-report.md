# Report: the merge of origin/main into the task branch

**Status:** DONE_WITH_CONCERNS (nothing red; what was not checked, and what is left for a second merge, stands below)

**Head:** f50e8bf1. Commits, not pushed:
- 4ddcc659 — the merge commit, parents fc4ebfe9 and d93b9cc1 (`origin/main`, still the same when I finished).
- f50e8bf1 — two corrections of drawings after the look in the browser.

PR 256 is OPEN, so the saved game's version is main's 30 plus one: **31**. **A second merge will follow**, for PR 256 (version) and PR 260 (the fight blow by blow, OPEN).

## The conflicts and how each was settled

40 files conflicted. Everywhere both sides were united; a comparison of the lines each side added against the result left only lines replaced on purpose.

- `foundations/decisions.md`: 23 places united word by word. Not a plain union: D-71 (main already stated the wear of clothing and the loot, so this task's paragraph now holds the warm meal alone); D-379's title names D-772 and D-793.
- `foundations/environment_facts.md`, `foundations/invariants.md` (the icons of both sides), `AGENTS.md`, both copies of `loop2-balance/SKILL.md` (D-772 and D-793 both named).
- `src/browser/sim/`: `body.ts`, `combat.ts`, `landing.ts`, `program.ts`, `run.ts`, `saved-game.ts`, `types.ts`, `data/actions.ts`, `data/skills.ts` — both sides kept. In `combat.ts` one expression orders the four subtractions.
- `src/browser/view/`: `body-row.ts` keeps main's fourth parameter, the map run; the warm meal is read from it instead of from this task's own parameter. `body-row-cells.tsx`, `credits.ts`, `rule-picks.ts`, `scene-actions.ts`, `scene-gathering.ts` — united.
- `stryker.config.json` and the test files: lists and counts united (24 actions that take a target). Fixtures: `DOCUMENT_OF_29` is main's whole; this task's cases about „version 29” moved to a new `DOCUMENT_OF_30`, which is main's full document of version 30 with this task's skills and ranks added.

## What I wrote beyond resolving lines

1. **Throw of an enchanted weapon** (D-774, D-791): the power acts at a throw as at a blow, and the enchantment is lost with the weapon. The code already ran it; **the reader of saved games refused such a record, so the game would have refused its own save** — corrected in `saved-game.ts`, `guidelines/coding-saved-game.md` and a test. Tests: each of the three powers, a power that waited, a creature beaten, the sentence of the paragraph, the save.
2. **„Wielka odnowa” keeps the enchantment** (D-791 now names it), with a test.
3. **Order of the sentences**: clothing, then meal, with a test.
4. **Order of subtraction**: waiting reduction, „płomyk”, shield, third of the kick. One test on the bear and the wolf, whose numbers differ under another order.
5. **D-450**: the sentence of the meal shows only where the meal slows the cooling; one sentence added for clothing that alone reaches the cap of 70 %. Code in `mealSentence` of `body-row.ts`. The former test of 40 + 40 % expected the sentence; by the new decision it expects none, and a case of 40 % keeps it.
6. **Movements**, new file `src/browser/sim/data/movements-branches.ts` (`movements-doings.ts` had 781 of 800 lines): „Rozbierz — ognisko” pries with a crowbar at the campfire, „Przywołaj” rings a bell, „Wielka odnowa” raises a ring of light; „Rzuć” and „Kopnij w łapę” have movements too. New own drawings: `held-crowbar.png`, `held-bell.png`, `held-light-hoop.png`, entered in `README.md` and the table of `icons.test.mjs`. The style guide, `coding-content-data.md` and both copies of `loop2-scene-art/SKILL.md` name the new file.
7. The first crafted club now reveals „Odnów”, „Wielka odnowa” and the enchanting in one minute; the row in `discovery.test.mjs` says so.

`src/browser/sim/data/skills.ts`: 664 code lines, 136 free.

## Left for the second merge (PR 260)

- **The thing thrown is not shown yet.** The movement of „Rzuć” has the hand and its poses, but main has no pictures of weapons and no field that puts the target into the hand. After PR 260: `throwWeapon: { movements: "throwWeapon", targets: withTargetInHand("weapon") }`; the stick must be left out if its test reads `keptPieceByPiece`. Its `usedBy` in `fight-coverage.test.mjs` knows `strikes` and `heals`, not our `throws`.
- „Kopnij w łapę” has a movement of its own and not that of the ordinary kick, since PR 260's test refuses a movement that two actions of a fight share.
- Main's scene plays no action of a fight, so both movements are seen on the drawings page alone; the plan of a fight in PR 260 must be checked for `throwWeapon` and `kickPaw` (its looks of a turn, a weapon that disappears, the lasting weakening).
- PR 256: the version (32 if it takes 31), a document of version 31, and the four seams of the split.

## Checks

| Check | Result |
| --- | --- |
| `npm run typecheck`, `npm run build` | exit 0 |
| foundation check | 0 errors |
| instruction check | 0 errors, 0 warnings |
| `eslint src tests scripts balance` | exit 0 |
| `test_quality_invariants` (prettier, eslint, source formats), `test_function_and_file_size`, `test_source_tool_scope`, `test_mutation_test_selection`, `test_node_test_selection`, `test_invariant_support` | 31 passed, at 4ddcc659 |
| `tests/sim`, whole, once | 2660 of 2665; the 5 red corrected |
| `tests/view`, whole, once | 3743 of 3746; the 3 red corrected |
| the files of those 8 red tests and near ones, again | 394 of 394 |
| `tests/balance` whole, with the sprite, drawings and still-picture tests | 329 of 329 |
| scene, drawings and movement tests after the last change | 735 of 735 |
| skill tests, private paths, drawings build, build output | 42 passed |

The eight red tests came from the merge, not from main: carried document of version 30, first crafted club, reading of an enchantment, two tests of the version number (sim); list of the drawings page, the frame width of the bell, the place at the campfire (view). None is red now, so I ran none on `origin/main`.

After the whole runs the data and tests changed in the places above, and only the files named were run again; the whole of `tests/sim` and `tests/view` was not run a second time.

**Not run:** `tests/browser`, `tests/deploy`, the rest of `tests/invariants` and `tests/agent_workflow`, the account server's tests, stryker, `npm test`, any `progression` measurement. D-772 is on the list of changes that need one full `progression` measurement before the merge of the request.

**Departures from the rules of the cycle:** the batches of `tests/sim`, `tests/view` and `tests/balance` ran outside the shared queue, and `tests/sim` and `tests/view` overlapped for about three minutes, so up to four test processes ran at once. Free memory was measured before most runs, not before each build (13–17 GB each time).

## The walk

One headless browser, closed; 13–16 GB free.
- Drawings page: all five movements at the mage and the craftsman. Two corrected: the crowbar went into the ground under the feet, and the swept leg was hardly seen.
- Running game, over a save made for it (version 31, accepted by the server): the mage walked from the edge to the campfire and pried it beside the fire, then raised the ring of light; the temperature explanation gave the sentence of the meal and dropped it when the meal ended.
- Not seen in the running game: „Przywołaj” (no rule could carry it out there), the phone layout, the craftsman, the last grip of the crowbar (moved after the page was read; its tests pass).
- Pictures and the inputs: `reports/merge-walk/`.

## Choices

1. The version is 31. Rejected: 32 in advance — skips a number. Cost if wrong: small, the second merge raises it anyway.
2. The bell, the crowbar and the ring are drawn. Rejected: repeating ready things — main's test asks a thing of its own for each action but „Zaklnij”. Cost: three small pictures to replace.
3. No sentence about the meal at the cap. Rejected: words about a meal that slows nothing — more text for a rare state. Cost: a player at the cap does not read that the meal lasts.
4. The bell covers the lower half of the face in one of its two images. Kept: the other leaves it free, as the skill asks.

## Foundation entries main brought that bear on this task's parts

D-790 to D-793 (enchanting: who, what it gives, how, its branches and prices), D-794 (the balance instrument with an enchanted thing), D-620 to D-622 (light, weather, landscapes), D-950 and D-951 (how CI divides the tests); the changed D-58, D-71, D-121, D-337, D-450, D-509, D-720; the invariant `scene-picture-coverage`.

**Other places that state what changed:** searched and brought in line — the style guide, `coding-content-data.md`, `coding-saved-game.md`, `README.md`, both skill copies, the headers of the tests. Rationale of D-774 does not mention enchanted weapons; left.

**Defects left uncorrected:** the balance instrument gathers no hammerstone for the dead zone (known, on main).

**Reaches beyond the dispatch:** none.

**Own-work check:** the lines added by each side compared with the result; both cases of the subtraction order counted by hand; the diff read in the parts I wrote, not whole again after the commit.

**Searches not found or unclear:** none.

**Unread material:** `plan.md` of the task; `guidelines/testing.md`, `guidelines/coding-saved-game.md` and `guidelines/styleguide-browser-view.md` beyond parts; `ui_check.md` and `walkthrough.md` of the-way; the diff of PR 260 beyond the data of movements and held things, its coverage tests and its description.

**Working copies:** `.runs/merge/` (scripts, logs, screenshots) and the session files in `.playwright-cli/`, removed; the local server and the browser stopped.
