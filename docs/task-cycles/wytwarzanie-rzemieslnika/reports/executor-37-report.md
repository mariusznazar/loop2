# Executor report — slice 37 (the last promised tests, and two sentences that became true)

**Status:** `done with concerns`. The slice's tests are committed. Its failing checks are fixed, except one scene-drawing test that belongs to slice 39. The full set was run once, before the three fixes made after it; the fixes were each run on their own file.

**Base:** 88ab3e0d5ddfef48645a8eca3d7180318774812b
**Worktree:** .runs/worktrees/wytwarzanie-rzemieslnika

## Commits (in order, all after the base)

1. `1cb93a39` — test: a hatchet in a pocket of the belt leaves the damage of a strike and what the shield takes off a blow as they are (D-456). `tests/sim/gear-combat.test.mjs` +105.
2. `2d28d410` — fix: a lighting by the flint reveals a fire started alone, and a finished Skrzesaj reveals no condition (D-121, D-195). The two hunks of the stray edit (`src/browser/sim/understanding.ts`, `tests/sim/discovery.test.mjs`) from `reports/main-checkout-stray-edits.patch`, applied with `git apply --include=…`. Checked against today's code: `discovery.test.mjs` 71 of 71 pass. The quoted D-121 sentences are in `foundations/decisions.md` (lines 8870–8871, 8884). The pieces hunk of the stray patch (`tests/sim/pieces.test.mjs`) is left out, as the coordinator asked.
3. `f6e053cf` — test: the panel order of Skrzesaj, Naostrz and Załataj names the icons slice 32 gave them. `tests/sim/flint.test.mjs` expects `sparkles` (was `ACTIONS.lightItem.icon`, now `match-tip`); `tests/sim/mending.test.mjs` expects `stone-wheel` for Naostrz and `sewing-needle` for Załataj, and the two titles name those icons. `flint` 22 of 22 pass, `mending` 24 of 24 pass.
4. `1d4d68a4` — test: the stock and the measured program hold their pieces with a spear the mage makes, not the club the craftsman makes (D-562). `tests/balance/pieces.test.mjs` only; the instrument is not changed. The stocker makes `spear` instead of `club`; the test lays the spear's recipe (sticks alone, 15 minutes) and adds `spear` to the making growers of `campfireCrafting` (a skill the mage has) in the overlay `LAID`. Both tests keep the same claims: the stock holds the pieces its manual runs made, with their numbers and wear, and the measured program starts each map run with them. `pieces.test.mjs` 10 of 10 pass. The overlay is restored after each test. Earlier, a `craftsman` archetype in the played side was tried and reverted; it did not work, since the stocker still did not bring a club out within 20 runs.

## Files changed (since the base)

| File | + | − |
|---|---|---|
| `tests/sim/gear-combat.test.mjs` | 105 | 0 |
| `src/browser/sim/understanding.ts` | 8 | 4 |
| `tests/sim/discovery.test.mjs` | 57 | 0 |
| `tests/sim/flint.test.mjs` | 2 | 2 |
| `tests/sim/mending.test.mjs` | 4 | 4 |
| `tests/balance/pieces.test.mjs` | 39 | 23 |

`src/browser/sim/data/maps.ts` and `src/browser/sim/data/items.ts` were not changed (see the foundation and comment search below).

## Checks

| Check | Command | Result |
|---|---|---|
| Gear-combat file | `npm test -- tests/sim/gear-combat.test.mjs` | exit 0, 10 of 10 |
| Archetype meeting | `npm test -- tests/sim/archetype-meeting.test.mjs` | exit 0, 10 of 10 |
| Discovery (stray hunks) | `npm test -- tests/sim/discovery.test.mjs` | exit 0, 71 of 71 |
| Flint | `npm test -- tests/sim/flint.test.mjs` | exit 0, 22 of 22 |
| Mending | `npm test -- tests/sim/mending.test.mjs` | exit 0, 24 of 24 |
| Pieces (balance) | `npm test -- tests/balance/pieces.test.mjs` | exit 0, 10 of 10 |
| Scene picture (view) | `npm test -- tests/view/scene-picture.test.mjs` | exit 1, 1 failing — see below |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" (run before the last three commits; the three only touched tests and product code without foundation entries) |
| Prettier | `npx prettier --check` on each changed file | exit 0 |
| ESLint | `npx eslint` on each changed file | exit 0 |

**The set run, and a mismatch with the handoff.** The handoff's `npm test -- tests/sim tests/view tests/balance` is refused by the npm script ("Expected exactly one test file, or no argument for the full gate", exit 2). I ran `node scripts/build.mjs`, then `node --test --test-concurrency=3 tests/sim/*.test.mjs tests/view/*.test.mjs tests/balance/*.test.mjs` once, 19:02 to 19:15, exit 1: 5839 tests, 5833 pass, 6 fail. Those six were, at that moment: the two `pieces` tests (fixed in commit 4), the flint panel-order test and the two mending panel-order tests (fixed in commit 3), and `scene-picture`'s badge test (not fixed, see below). This is not the full gate (no `npm test` with no arguments, and no instruction check).

**Still failing:** `tests/view/scene-picture.test.mjs:376` "the badge shows the icon of the action, the file of the rule's row, for each action". It throws `TypeError: Cannot read properties of undefined (reading 'name')` in `badgeWords` (`dist/browser/view/scene-picture.js:52`), called from `sceneDrawing` for an action that has no scene words yet. This is the scene's drawing of the new actions, which the handoff names as slice 39's. I did not change it.

## Own-work check (section 3)

- Requirement: a hatchet in a pocket changes neither the damage of a strike nor what a shield takes off a blow (D-456).
- Check: the two tests in commit 1, with the literal values 6, 79 and 5.
- Result: both pass. Not run: a break-and-see of the code; these are not invariant tests.

## Sentences and comments (the search of section 1)

- **D-542 *Rejected* "since the mage no longer makes clothing"**: true. The mage's predispositions in `src/browser/sim/data/archetypes.ts` hold no `clothingCrafting`, and `clothingCrafting.grownBy` (checked in `tests/sim/catalog-loot-weapons.test.mjs:217`) names only items and patching. No change.
- **`src/browser/sim/data/maps.ts:585`** "Met before Zbocze — grań, which asks for his work (D-542)." — true. Not changed.
- **Mage with making or repair in `src/browser/sim/`**: the hits are `carried-programs.ts:57–82` and `carried-save.ts:80–133`, which describe the D-96 rule that the mage passes over the rules of a craftsman's making or repair; they are accurate history. None in `data/items.ts` or `data/maps.ts`. Not changed.
- Named, not changed: `src/browser/sim/data/items.ts:700` "a new one from the recipe, since no mark of repair is given." is about the hatchet; the task's point 12 covers it.

## Corrections of the coordinator's answer

- The pieces tests use a made-up piece through the overlay, as the answer asks. The mage cannot make a club since D-562, so the stocker now makes a spear whose making grows `campfireCrafting`.

## Reaches beyond the dispatch (section 1)

- `tests/sim/catalog-loot-weapons.test.mjs:196–225`, `src/browser/sim/data/archetypes.ts`, `skills.ts`, `worn.ts`, `combat.ts` (for the new tests).
- `foundations/decisions.md:8866–8884` (D-121 sentences), and the D-144 Verification line with the shield sentence.
- `balance/campaign.mjs`, `balance/engine.mjs`, `balance/progression.mjs`, `balance/stock.mjs` (grep only).
- `src/browser/sim/data/actions.ts` (the icon of each action: `lightItem` match-tip, `flintItem` and `flintCampfire` sparkles, `repair` auto-repair, `sharpen` stone-wheel, `patch` sewing-needle).
- `src/browser/sim/data/items.ts` (spear row, lines 494–514), `src/browser/sim/data/maps.ts:566–572` (stone on forest stock).

## Unread material

- The plan, not opened (as the handoff says).
- The task passages beyond points 11, 12 and 16 (read in lines 118–139).
- `foundations/decisions.md` — only the D-456, D-542, D-144 and D-121 passages named above.
- `reports/main-checkout-stray-edits.patch` — only the two hunks applied and the pieces hunk's header (not applied).

## Searches not found or unclear

- Stone on Skraj lasu (`forestEdge`): not checked; `maps.ts:477` says stone lies on Zbocze alone.
- Why the craftsman's stocker did not bring a club within 20 runs (the earlier attempt): not traced; no longer needed after commit 4.
- The scene-picture badge `TypeError`: cause traced to `badgeWords` lacking words for an action; the list of actions without words was not enumerated.

## Working copies

- `.runs/executor-37/` (logs and a copy of `pieces.test.mjs` as at base) — removed by its full path.
- `.runs/pieces-block.mjs`, `.runs/pieces-new.mjs` — removed after the splice.
- `.runs/discovery.log`, `.runs/fm.log`, `.runs/sp.log`, `.runs/pieces.log` — removed.
- `dist/` is the product's build output in the ignored directory, not a copy of mine.
- No browser was opened. No other worktree was made.

## Problems as observed

- The handoff's set command is refused by the npm script (one file only); the equivalent `node --test` run is reported as such.
- `scene-picture` badge test fails on the scene's drawing of the new actions; it is slice 39's, as the handoff says, and is named here so that the orchestrator sees it.
- The full set was run before commits 2 to 4. Their files were each run on their own; the full set was not run again.
