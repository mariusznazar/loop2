# Report — executor of Slice 5 (task cycle `sciany-drabiny`)

**Status:** done with concerns

**Note:** Slice 5 tests are written first on the task branch and fail only for the slot „Plecy”, the item `hideCarrier` and the backpack's height; the one pass that is a concern is `tests/invariants/test_content_identifiers.py`, which passes because the data has no such item yet.

**Commit:** `c4114aa5` on `task/sciany-drabiny` (one commit, by path, nothing pushed). Worktree clean after the commit.

**Check line:** focused tests fail as expected in traits (2 of 16), data (6 of 66), gear-state (4 of 13), gear-condition (1 of 5), trip (2 of 26), loot (2 of 13), judging (1 of 21); `test_content_identifiers.py` passes (5 of 5, not failing as the slice expects); `gear-rule-panel` passes (4 of 4); foundation check reports 10 errors, none in this slice's files; the full gate was not run (by handoff).

**Files changed (added / removed lines):**
- `tests/invariants/test_content_identifiers.py` +1 / −0
- `tests/sim/data.test.mjs` +84 / −2
- `tests/sim/gear-condition.test.mjs` +3 / −1
- `tests/sim/gear-state.test.mjs` +7 / −4
- `tests/sim/judging.test.mjs` +25 / −1
- `tests/sim/loot.test.mjs` +65 / −9
- `tests/sim/traits.test.mjs` +36 / −0
- `tests/sim/trip.test.mjs` +73 / −4
- `tests/sim/unfitted-fixture.mjs` +6 / −2

No product code (`src/`, data files) was changed.

## What was written

- **traits:** the cap is the carrying capacity with `gear.back` null (fails: the slot is missing); the cap rises by `ITEMS.hideCarrier.carries.pieces` with the item worn on „Plecy”, and carrying capacity stays 15 (fails: item and raise missing); the item in the backpack raises nothing (passes on base, a guard).
- **data:** the item list gets `hideCarrier` last, and the fit list gets `hideCarrier: "back"`; a new test checks the row: name „nosidło ze skóry”, plurals „nosidła ze skóry” and „nosideł ze skóry”, no word „plecak”, revealed by the beaten wolf, `keeping: "counted"`, fits `back`, recipe 2 `wolfHide` and 1 `rope` in 20 minutes, a positive whole `carries.pieces`, no weapon/clothing/shield/tool/drawn/binding/repair; a new test checks the nine slots (`back` last after the three pockets), `GEAR_PLACES.back.name` „Plecy”, and that `drop` stands right after `patrol` in the actions' data. The craft pair for `hideCarrier` is added to „Wytwarzanie prostych narzędzi” and `hideCarrier` to the beaten-wolf reveal row; the D-121 quote for it is added.
- **gear-state:** nine slots with „Plecy” last; `EMPTY_GEAR` holds `back: null`; the fitting list ends with `["hideCarrier", "back"]`; the no-item case names the back among the worn places (its expected list is unchanged, since `hideCarrier` is laid with no place there).
- **gear-condition:** `NO_GEAR` holds `back`; `GEAR_PLACES` ends with `"back"` (fails: „back” is not a place yet).
- **unfitted-fixture:** `WORN_PLACES` = secondHand, head, torso, legs, back, with a comment saying why.
- **trip:** new tests: a send takes in up to 15 + raise berries with the item worn and 15 without; a completion brings out up to the same height (both fail on the raise/height as expected). Quotes of D-188 (two lines) and D-187 are brought to the words of the foundation; the `carry`-named test title is updated.
- **loot:** `encounter` helper takes `gear`; the D-64 quotes are brought to the words of the foundation; two new tests (one free slot under the raised height loses the fang; full at the raised height takes nothing).
- **judging:** D-439 quote brought to the words of the foundation; new test: a plan of 60 berries from a chest of 60 is cut to 15 without the item and to 15 + raise with it.
- **test_content_identifiers.py:** ENTRIES gets `{"kind": "item", "id": "hideCarrier", "name": "nosidło ze skóry"}`.

Raise values: no test pins the number; each reads `ITEMS.hideCarrier.carries.pieces` (the loot test with a one-slot room uses `15 + RAISE − 1`, and the judging and send tests need the raise to be below the plan's 40 or 60 counts, which the data tuning will keep).

## Own-work check (section 3)

- **Requirement:** the tests fail only for the slot, the item and the height, pin no raise value, and carry the foundation's words in their quotes.
- **Check:** (1) ran each focused file and read each failing message; (2) grepped the commit's added lines for `15 + 5`, `pieces: 5` and `carries: { pieces: 5` — 0 hits; (3) ran the foundation check before and after the commit.
- **Showed:** every failing assertion is about the missing slot (`gear.back` undefined vs `null`, nine-key lists, `back` not a place), the missing item (`ITEMS.hideCarrier` undefined, key lists, `craft hideCarrier` pair, beaten-wolf item list), or the missing raise (`carries.pieces` undefined, height 15 vs 15 + raise). No failure came from a crash in unrelated code. The foundation check shows no error for this slice's files any more (the six quotes of D-64, D-187, D-188 and D-456 and D-439 that were reported are gone). One gap: the content-identifiers check does not fail, because the tripwire reads the data, which has no `hideCarrier` yet; it becomes a real check when Slice 6 adds the item. The guards that pass on base (the item in the backpack raises nothing; the unfitted-data case) are by design.

## Checks run (command → exit code)

1. `npm test -- tests/sim/traits.test.mjs` → 1 (2 of 16 failing: the slot and the item/raise, as above); rerun after Prettier → 1, same two.
2. `npm test -- tests/sim/data.test.mjs` → 1 (6 of 66 failing: key lists, fitting map, revealing rows, craft pairs, hide carrier row, nine slots).
3. `npm test -- tests/sim/gear-state.test.mjs` → 1 (4 of 13 failing: `EMPTY_GEAR` comparisons with eight-key gear, nine-slot list, fitting list).
4. `npm test -- tests/sim/gear-condition.test.mjs` → 1 (1 of 5 failing: `back` not a place).
5. `npm test -- tests/sim/trip.test.mjs` → 1 (2 of 26 failing, the two new tests); rerun after Prettier → 1, same two.
6. `npm test -- tests/sim/loot.test.mjs` → 1 (2 of 13 failing, the two new tests).
7. `npm test -- tests/sim/judging.test.mjs` → 1 (1 of 21 failing, the new test).
8. `npm test -- tests/invariants/test_content_identifiers.py` → 0 (5 tests OK; not failing, see own-work check).
9. `npm test -- tests/view/gear-rule-panel.test.mjs` → 0 (4 of 4 pass; reached by the fixture change).
10. `npm test -- tests/view/gear-editor.test.mjs` → 0 (11 of 11 pass; reached by the fixture change, not in the Checks).
11. `python -B .the-way/elements/common/foundation_check.py` → 1, 10 errors, none in this slice's files (base had 18 lines including the listing line). Remaining: `tests/balance/progression.test.mjs:577` and `:604` (D-468, Slice 11); `tests/sim/data.test.mjs:460` (D-438, Slice 13, was line 459 on base); `tests/sim/pieces-transfer.test.mjs:466` (D-439, Slice 8 per handoff); `tests/sim/saved-game.test.mjs:5002` (D-456, Slice 7); `tests/view/end-window.test.mjs:634`, `tests/view/maps-screen.test.mjs:976`, `tests/view/run-header.test.mjs:383`, `tests/view/trip.test.mjs:157` and `:158` (D-188, Slices 21b, 21c, 28). The `trip-transfer` listing no longer appears.
12. `./.runs/quality-venv/Scripts/ruff.exe format --check --config ruff.toml tests/invariants/test_content_identifiers.py` → 0; `ruff check` on the same file → 0.
13. `node node_modules/prettier/bin/prettier.cjs --check` on the eight changed `.mjs` files → 0 after `--write` on `traits` and `trip` (the base versions were already formatted).
14. `node node_modules/eslint/bin/eslint.js` on the eight changed `.mjs` files → 0.

Not run: the full gate `npm test` with no file (by handoff). No check ran longer than 15 minutes.

## Other places that state what changed

Searched for the eight-slot gear (`eight slots`, `pocket3`, `EMPTY_GEAR`-like literals) and for the cap read as carrying capacity. Found, and **not changed** (outside this slice's Change; I did not open each one):

- Test files with an eight-key gear literal or a comment saying „eight slots”, which will fail deepEqual or key checks once Slice 6 adds `back` to the gear: `tests/sim/actions.test.mjs:506-507`; `tests/sim/gear-combat-wear.test.mjs:36`; `tests/sim/gear-combat.test.mjs:24`; `tests/sim/gear-transfer.test.mjs:48`; `tests/sim/gear-wear.test.mjs:56`; `tests/sim/piece-wear.test.mjs:31`; `tests/sim/pieces-run.test.mjs:46`; `tests/sim/pressure.test.mjs:51`; `tests/sim/saved-game-pieces.test.mjs:51`; `tests/sim/saved-game.test.mjs:1041` and `:1515`; `tests/sim/weapon-wear-runs.test.mjs:60` and `:72`; `tests/sim/weapon-wear.test.mjs:47`; `tests/view/character-gear.test.mjs:1` (eight tiles of screen Postać).
- Other files that mention `pocket3` (gear literals or pocket lists, not read one by one): `tests/balance/gear.test.mjs`, `tests/balance/loop.test.mjs`, `tests/sim/gear-acts.test.mjs`, `tests/sim/hatchet-gathering.test.mjs`, `tests/sim/pieces-transfer.test.mjs`, `tests/sim/piece-wear.test.mjs`, `tests/sim/pieces-run.test.mjs`, `tests/sim/skills.test.mjs`, `tests/sim/team.test.mjs`, `tests/sim/sense-renew.test.mjs`, `tests/sim/gear-transfer.test.mjs`, `tests/sim/weapon-wear.test.mjs`, `tests/view/character-gear-pick.test.mjs`, `tests/view/character-gear-pieces.test.mjs`, `tests/view/chronicle.test.mjs`, `tests/view/gear-lines.test.mjs`, `tests/view/hand-piece-words.test.mjs`, `tests/view/wearable-words.test.mjs`.
- Product code that reads the cap as carrying capacity (Slice 6 territory): `src/browser/sim/loot.ts:35`, `src/browser/sim/gathering.ts:89` and `:96`, `src/browser/sim/program.ts:574`, `src/browser/sim/understanding.ts:419`, `src/browser/sim/saved-game.ts:416-417` (the traits read), `:1493`, `:1580`, `:1630`, `src/browser/sim/trip.ts:122`, `src/browser/sim/judging.ts:83`, `src/browser/sim/loop.ts:82`, `src/browser/sim/game.ts:352`; the screens `src/browser/view/end-window.tsx:112`, `src/browser/view/maps-screen.tsx:262`, `src/browser/view/run-header.tsx:75`.
- `foundations/decisions.md:13692` (D-456 Verification, a „violates” example: „a gear of eight slots”): left as written, since it is a violating example, not a statement of today.

## Unread material

- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read whole.
- `guidelines/coding.md` and `guidelines/testing.md`: read whole (testing.md in three reads). The coding guide's kind-specific files (`coding-simulation-module.md`, `coding-content-data.md`) were not read: no product code changed.
- Foundation not read: D-469, D-179, D-480 (named in the handoff's *Read*); `foundations/invariants.md:236-247` (content-identifiers) and `foundations/part_map.md:34-66` (simulation) — only the ranges the handoff gives, not read here. D-121: read only its quoted sentence and the paragraph around it (`decisions.md:8178-8200`).
- Task passages: taken from the handoff, `task.md` not opened.
- Not read because they do not apply: `task-cycle/change/ui_check.md` and `walkthrough.md` (no screen or user-visible behaviour changed; only tests), `project-level/technology/reserved_choices.md` (no choice needed).

## Searches not found or unclear

- No product item `hideCarrier` or slot `back` exists yet, so tests fail there by design; the icon for the item is not settled by any decision, so no test pins it.
- The content-identifiers test passes instead of failing (see own-work check).
- The handoff's *Read* ranges and the *Current ranges* differ (e.g., D-64 `6891-6915` against the current `6891-6915`); I used the current ranges, which hold.
- Reach beyond the dispatch: `src/browser/sim/data/items.ts` (rows 1-130 and 240-540, not 130-240), `src/browser/sim/types.ts` (315-356), `src/browser/sim/trip.ts` (110-140 and grep), grep of `maps.ts`, `balance.ts`, `actions.ts`, and parts of the existing test files; the global rule files `.ai/rules/scripts.md` and `.ai/rules/git.md`, which a hook asked me to read before a script and a commit.

## Choices made

- The raise is read from the row in every test; the item's icon is not pinned.
- `WORN_PLACES` takes `back` last (after `legs`), as a fixture list; the comment says why.
- The judging test uses a 60-berry plan on a 60-berry chest, so only the height cuts it.
- The trip warning (D-188) has no new height test; only its quotes changed, since its existing tests use numbers (the test's tripEntryCut calls already take the height as a number).

## Working copies

No working copy was made. `.runs/executor-5/` held only this slice's check logs; it was removed by path before this report.
