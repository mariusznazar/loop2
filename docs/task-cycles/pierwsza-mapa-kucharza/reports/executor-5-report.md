# Executor 5 — report

## Status

done with concerns. The slice's goal is made and its *Checks* pass, but the slice leaves failing tests that its *Goal* does not announce (below). The orchestrator decides which slice repairs them.

## Concerns

1. **A saved game of the current version is refused once the data hold the new item.** A backpack of the document must count every item (`backpack()` in `src/browser/sim/saved-game.ts:761-766`), and a document written before this commit has no `mushroomsWithBerries` key, so the load answers `shape`. Verified with the probe `reports/executor-5-probe.mjs`: a game sent to a map loads with the key (`ok: true`) and, with that one key deleted, is refused as `shape`. To run it again, copy it to `.runs/executor-5/probe.mjs` (its imports are relative to that depth), `npm run build`, `node .runs/executor-5/probe.mjs`. I expect the save-version step of a later slice (slice 10 by the *Goal*'s wording) to repair it; that is a guess, I did not open the plan. No file of the save is in this slice's *Change*.
2. **Failing after the change, passing on the base b180899eb** (base run of `saved-game-dish`, `dishes-unmeasured`, `saved-game`, `carried-save`, `carried-fields`, `carried-versions`, `waiting-loop`: 267 tests, 267 pass, 0 fail):
   - `tests/sim/saved-game.test.mjs` (35 failure locations in the log, the summary's repeats included) and `tests/sim/carried-fields.test.mjs` (1: „every field of a full document of the current version is carried or listed as skipped”) — cause 1. The cause for these is inferred from the probe and from their names; I did not read each assertion.
   - `tests/sim/saved-game-dish.test.mjs`, 6 cases („a dish of either thing … loads and saves in …” and „a burning campfire and one with embers load and save in …”, 3 places each) — same inference.
   - `tests/balance/dishes-unmeasured.test.mjs:32`, „the game has its two dishes” — expects exactly `["berrySoup", "mossBrew"]`. The slice did what its *Goal* asks. The file is of `balance-tools`, outside my *Change*; the fix is the third name in that list and „three” in the title and comment (lines 32-34).
   - The handoff says the tests of the current document, listed at the head of the plan, stay failing until slice 24. I did not get that list, so some of the above may be on it.
   - I ran a selection of the 41 `saved-game*`/`carried*` files, not all; others that build a current document from a fixture probably fail the same way.

## Files and commit

Commit `45c9864685aad496248d731fc2536795978ea3a5` (`feat: :sparkles: add the dish of mushrooms with berries, which doubles the return of nature energy`).

| File | + | - |
|---|---|---|
| `assets/icons/mushrooms-with-berries.svg` | 1 | 0 |
| `src/browser/sim/body.ts` | 11 | 4 |
| `src/browser/sim/camp-minutes.ts` | 2 | 2 |
| `src/browser/sim/cooking.ts` | 10 | 2 |
| `src/browser/sim/data/item-rows-dishes.ts` | 30 | 2 |
| `src/browser/sim/data/items.ts` | 35 | 21 |
| `src/browser/sim/data/revelations.ts` | 4 | 0 |
| `src/browser/sim/run.ts` | 1 | 0 |
| `tests/sim/dishes-data.test.mjs` | 51 | 3 |
| `tests/sim/mushrooms-with-berries.test.mjs` | 269 | 0 |

## Names later slices use

- Row: `dish.hastens: { what: "natureEnergy", percent: 100, minutes: 180 }` — 100 means faster by 100 %, as `slows.percent` means slower by that much. The type (`DishEffect` in `items.ts`) admits `slows` or `hastens`, never both.
- `plural.one?` of `ItemDef` — the word for one piece; absent means the name. Nothing reads it yet (slice 6).
- Revelations: `{ kind: "fedEntered" }` (first minute on a map with those fed, slices 8 and 9) and `{ kind: "recipeGiven"; item: ItemId }` (slice 11). Nothing produces either yet. `completed-understanding.ts:revealedByHeld` answers `false` for both by its `default`.
- `cooking.ts`: `dishHaste(item): number`; `dishMinutes` reads either effect. `body.ts`: `regainedNatureEnergy(energy, satiety, dish = null)`.
- `dishSlowing` is `null` for the new dish, so until slice 6 the knowledge card gives it no base values of a dish and no line stands under nature energy.

## Checks

| Command | Result |
|---|---|
| `npm run build` | 0 |
| written first, failing: `node --test --test-concurrency=2 tests/sim/mushrooms-with-berries.test.mjs tests/sim/dishes-data.test.mjs` before any change of code | failed (the new file first did not load for a wrong import, then stopped on the missing row) |
| the same file with the data row and types only | 7 pass, 5 fail on assertions (energy 10.5 against 11; the dish not replaced; one wrong expectation of mine, `3 × jagoda` for `1 × jagoda`, corrected) |
| the same two files after the code | 23 pass, 0 fail |
| through the heavy queue: `node --test --test-concurrency=2` of `dish-effect`, `cooking-run`, `camp-energy`, `camp-cooking`, `completed-understanding`, `discovery`, `dishes-data`, `mushrooms-with-berries`, `import-cycles`, `dish-condition`, `cooking-tree`, `saved-game-dish`, `body`, `camp-cooking-pick`, `camp-programs` (all `tests/sim`), `tests/balance/dishes-unmeasured`, and `tests/view/` `body-row-dish`, `knowledge-facts`, `knowledge-view`, `knowledge-card-facts`, `knowledge-entering`, `item-details`, `item-verb-panel`, `camp-lines`, `icons`, `rule-panel-descriptions` | 420 tests, 413 pass, 7 fail: `saved-game-dish` (6), `dishes-unmeasured` (1) |
| through the heavy queue: `saved-game`, `carried-save`, `carried-fields`, `carried-versions`, `waiting-loop`, `mushrooms-with-berries` | 260 tests, 224 pass, 36 fail (concern 2) |
| after the last edit: `mushrooms-with-berries`, `dishes-data`, `dish-effect`, `camp-energy`, `import-cycles` | 48 pass, 0 fail |
| `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_icon_file_content` | 0 |
| `... tests.invariants.test_new_mechanic_entries` | 0 |
| `... tests.quality.test_function_and_file_size` (heavy queue) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1: two errors, `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83` quoting `D-466`; the base gives the same two |
| `npx eslint` and `npx prettier --check` on the changed `.ts`/`.mjs` | 0 |

Not run: `npm test` (forbidden here); `tests/sim/data.test.mjs`, `former-names`, `content-identifiers`, `tests/view/thing-pick`, `program-editor`, `action-suggestion` (announced as left failing). `tests/view/icons.test.mjs`, announced as failing until slice 16, passed in the run above.

## Own-work check

Requirement most at risk that no test of mine holds: „a dish holds one of the two” effects. Check: added `slows` beside `hastens` in the new row for a moment and built. `tsc` refused it (`items.ts(935,12): error TS1360`, `items.ts(968,14): error TS2322`); the row was restored from a copy and the build passes.

## Walk

The change alters no behaviour a player reaches: no minute reveals the dish until slice 11, so it cannot be cooked, picked or seen, and its icon is drawn nowhere. The one effect a player would meet in this intermediate state is concern 1, which is not a screen to walk. The icon was looked at in a rendering at 16, 32 and 256 px; its colours are all held by other icon files.

## Choices

- `hastens` with `percent: 100`, rather than a factor or `percent: 200`. Cost if wrong: one number and one formula.
- Haste read through `dishHaste` in `cooking.ts`, rather than in `worn.ts` beside `dishSlows` (`worn.ts` is not in my *Change*). `body.ts` now imports `cooking.js`; `import-cycles` passes.
- The camp and the map take the dish that works before the minute counts it down, as the slowing does, so 180 minutes are hastened.
- Revelation names `recipeGiven` and `fedEntered` (the plan section names neither), rather than `taught`.
- Description: „Duszone grzyby z jagodami, po których szybciej wraca energia natury.” Instrumental: „grzybami z jagodami”; gender `plural`. These three are mine; the task gives none.
- No existing test expectation was weakened; `dishes-data.test.mjs` gained the third dish and two titles say „every dish” / „no dish” in place of „both” / „neither”.

## Other places that state what changed

Searched tracked files (without `.the-way`, `foundations`) for „two/both/either dish(es)”, „what a dish slows”, „soup and the brew”, „dwie/obie potrawy”; and the code for `slows`, `dishSlowing`, `dishMinutes`, `regainedNatureEnergy`.

- Changed (in my *Change*): the head comment of `item-rows-dishes.ts`; the doc of `dish` in `items.ts`; the doc of `livedMinute` in `camp-minutes.ts`.
- Named only, outside my *Change*:
  - `tests/balance/dishes-unmeasured.test.mjs:32-34` — „its two dishes” (fails, concern 2).
  - `tests/sim/data.test.mjs:1967` and `:2835` — „the two dishes”.
  - `foundations/decisions.md`, *Verification* of D-1023, D-377 and D-1007 — each says no test checks the numbers of „Grzyby z jagodami” or the return of nature energy while it works; `tests/sim/mushrooms-with-berries.test.mjs` now does, with `decision:` lines.
  - `src/browser/view/body-row.ts:464` — the explanation of nature energy says the data's regain per minute also while the dish works (presumably slice 6).
- Left as they are: `saved-game-fixture.mjs:77`, `saved-game.test.mjs:108`, `saved-game-dish.test.mjs:250` speak of past versions; `cooking-tree.test.mjs:130` speaks of the two dishes of the meeting, which still holds; `items.ts:29` („What a dish slows”) documents `DishNeed`, which is unchanged.
- No code was taken over as a second case.

## Reaches beyond the dispatch

- `src/browser/sim/completed-understanding.ts` (whole), `revealing-events.ts`, `worn.ts`, parts of `saved-game.ts`, `run.ts`, `landing.ts`, `camp-pick.ts`, `view/body-row.ts`, `view/knowledge-facts.ts` — consumers of the changed types.
- D-425 (`foundations/decisions.md:898`) — the threshold, since `items.ts` is long; D-1006 (`:9689`) — a sentence to quote for the revelation test.
- Test fixtures and neighbouring tests (`camp-fixture`, `understanding-fixture`, `camp-cooking`, `cooking-run`, `dish-condition`, `discovery`, `tests/view/icons.test.mjs`) — patterns for the new test.
- `.the-way/task-cycle/change/slice.md`, `src/browser/AGENTS.md`.

`walkthrough.md` and `ui_check.md` were not read, since the change alters no behaviour a player reaches and no screen.

## Working copies

`.runs/executor-5/` (under the task's worktree): the icon script and preview, a copy of the data rows, logs, the probe, and a detached worktree `.runs/executor-5/base` of b180899eb with its own `npm ci` (heavy queue). The worktree was removed with `git worktree remove --force` and pruned, the directory removed. The probe is kept beside this report.

## Unread material

- `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json`: its head (`about`, `plates`, icons 96 to 98) and grid 99, not the rest.
- Everything else the section names was read in the named ranges; D-1025's range was read with D-1023 around it.

## Searches not found or unclear

- The list of „tests of the current document” at the head of the plan, which the section refers to but does not give.
