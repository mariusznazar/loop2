# Executor report 2 — slice 17 of the task katalog-przedmiotow

## Status

`done with concerns`

The slice is made and committed. Concerns: the browser walk of `walkthrough.md` was not performed (see **Walk**), and the own-work check covers the reveal by data and the discover function, not an end-to-end beaten bear.

## Commits

- `5e4c8a71` feat: the loot of a beaten wolf and a beaten bear, the stone knife, the spear and the fang knife as rows of the items, revealed by the first beaten attack of a creature in the minute its turns resolve, and the making of the three weapons and the repair of the spear grow the tree of simple tools (slice 17, D-121, D-128, D-144, D-145, D-456, D-478, D-479)

Base: `983b2c11`. Branch `task/katalog-przedmiotow`.

## Files changed

| File | Added | Removed | In the Change |
|---|---|---|---|
| `src/browser/sim/data/items.ts` | 80 | 1 | yes |
| `src/browser/sim/data/revelations.ts` | 6 | 1 | yes |
| `src/browser/sim/data/skills.ts` | 4 | 0 | yes |
| `src/browser/sim/understanding.ts` | 4 | 0 | yes |
| `src/browser/sim/game.ts` | 5 | 1 | **no** (reach, see below) |
| `tests/sim/catalog-loot-weapons.test.mjs` | 251 | 0 | yes (new) |
| `tests/invariants/test_content_identifiers.py` | 6 | 0 | yes |
| `tests/sim/data.test.mjs` | 47 | 4 | yes |
| `tests/sim/discovery.test.mjs` | 2 | 1 | yes |
| `tests/sim/saved-game.test.mjs` | 30 | 6 | yes (Prettier also rewrapped existing lines) |
| `tests/sim/pieces.test.mjs` | 19 | 13 | **no** (reach, see below) |
| `tests/view/icons.test.mjs` | 12 | 1 | **no** (reach, see below) |
| `stryker.config.json` | 1 | 0 | yes |

Total: 466 insertions, 29 deletions in the commit (13 files).

## Rows and choices

- Six rows at the end of `ITEM_ROWS`, in this order: `wolfHide` „skóra wilka” (`animal-hide`, counted, beaten wolf), `wolfFang` „kieł wilka” (`saber-tooth`, counted, beaten wolf), `bearFur` „futro niedźwiedzia” (`paw`, counted, beaten bear), `stoneKnife` „kamienny nóż” (`plain-dagger`, piece by piece, gathered stone), `spear` „włócznia” (`stone-spear`, piece by piece, gathered stone), `fangKnife` „nóż z kła” (`bone-knife`, piece by piece, beaten wolf).
- Plural forms: „skóry wilka” / „skór wilka”; „kły wilka” / „kłów wilka”; „futra niedźwiedzia” / „futer niedźwiedzia”; „kamienne noże” / „kamiennych noży”; „włócznie” / „włóczni”; „noże z kła” / „noży z kła”.
- Numbers (first choices, for the orchestrator to check): stone knife damage 8, blows 30, recipe 2 stone, 10 minutes; spear damage 14, blows 16, recipe 1 stick + 1 stone + 1 rope, 15 minutes, binding, repair with 1 rope giving back 10 blows (the club's threshold); fang knife damage 10, blows 36, recipe 1 wolf fang, 10 minutes. The three weapons use the club's draw widths and bonuses (damage width 4 bonus 1; blows width 6 bonus 2), fit the main hand and have no use other than as weapons.
- Rejected: a stone knife made with a stick as well (the handoff says "made from stone"); a spear with a repair threshold other than 10 (the handoff says the club's).
- Trees: `toolmaking` (Wytwarzanie prostych narzędzi) grows by `craft` of the three weapons and by `repair` of the spear (`skills.ts`). `oneHandedCombat` already covers every weapon by `strike`.
- Reveal: the new revealing kind `{ kind: "beaten"; creature }` in `revelations.ts`. `understanding.ts` `happened` reads it from `combatEnded` with outcome `creatureDefeated` in the minute the turns resolve, taking the creature from `after.lastCombat.creatureId`, before the early returns for a non-rule activity. `game.ts` now also calls `discover` on the finishing minute when that event is present, so the reveal is read in the resolve minute; it was read only at an `attacked` event before.
- The `ItemRow` type's `revealedBy` now allows `creature` as well as `item`, so the beaten rows type-check.
- No loot delivery, no backpack, no chronicle entry: as the coordinator's answer says, the loot is slice 18's.

## Checks

Written first: `tests/sim/catalog-loot-weapons.test.mjs`. I wrote it before the implementation, but its first run came after the implementation: no failing run was captured for it. That is a deviation from the method, not hidden.

On the current commit (each in the foreground, one file per call):

- `npm test -- tests/sim/catalog-loot-weapons.test.mjs`: exit 0, 10 pass.
- `npm test -- tests/sim/data.test.mjs`: exit 0, 61 pass (after the test updates; before them, 5 failed, see below).
- `npm test -- tests/sim/discovery.test.mjs`: exit 0, 53 pass.
- `npm test -- tests/sim/weapon-wear.test.mjs`: exit 0, 12 pass.
- `npm test -- tests/sim/pieces.test.mjs`: exit 0, 11 pass (after the test updates; before them, 2 failed, see below).
- `npm test -- tests/sim/saved-game.test.mjs`: exit 0, 61 pass (after the fixture update; before it, 28 failed, see below).
- `npm test -- tests/sim/loop.test.mjs`: exit 0, 46 pass.
- `npm test -- tests/invariants/test_content_identifiers.py`: exit 0, 5 tests OK (before the six entries were added, 1 failed).
- `npm test -- tests/invariants/test_icon_credits.py`: exit 0, 3 tests OK.
- `npm test -- tests/view/icons.test.mjs`: exit 0, 47 pass (before the six item lines were added, 10 failed).
- `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0, 1 test OK.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `npx prettier --check` on every changed TS and JS file: first run failed for `tests/sim/catalog-loot-weapons.test.mjs`, `tests/sim/saved-game.test.mjs` and `tests/view/icons.test.mjs`; I ran `npx prettier --write` on those three; the second check passed for all of them.

Results of the tests that failed after my change, on my base (`983b2c11`, checked out in place for each file, then restored to the commit):

- `tests/invariants/test_icon_credits.py`: fails on the base, exit 1, `test_credits_section_credits_each_icon_file` (animal-hide.svg and the other new icons lack a credit line). Passes on the commit. This is the test the slice repairs.
- `tests/sim/data.test.mjs`: on the base exit 0, 61 pass. On the commit before my test edits: 5 failed (the item key lists, the resource walk, the pairs of trees, the revealing rows, the campfire key list). I updated those expectations to the six new rows and the stone's reveal.
- `tests/sim/pieces.test.mjs`: on the base exit 0, 11 pass. Before my edits, 2 failed: the list of kinds kept piece by piece (now the club and the three weapons), and a test that injected a fake kind named `spear`, which now exists as data. I renamed the injected fixture to `pike` (name „dzida”) and changed nothing else.
- `tests/sim/saved-game.test.mjs`: on the base exit 0, 61 pass. Before my fixture update, 28 failed: the `withCatalogItems` helper lacked the six new keys. I added them.
- `tests/invariants/test_content_identifiers.py`: on the base OK. Before my edit, 1 failed (the tripwire needs the six new item entries). Added.
- `tests/view/icons.test.mjs`: on the base exit 0, 47 pass. Before my edit, 10 failed (the expected item lines). I added the six lines. The handoff said this file was left failing by slice 16; it was not (see the answer in handoff 2).

## Own-work check (section 3)

Requirement: the first beaten attack reveals its items in the minute its turns resolve, only once, and the gains of the weapons hold against the club and the stone knife.

Checks: `tests/sim/catalog-loot-weapons.test.mjs`:
- the first beaten wolf in a manual map run (forestDeep, the encounter test's setup with the attack at minute 181 and the resolve at 186) reveals `wolfHide`, `wolfFang` and `fangKnife`, and a combat event of `creatureDefeated` at minute 186: pass;
- a wolf beaten with every item already known reveals no item: pass;
- the bear, which no five-minute encounter of the data beats (120 health, 3 damage per kick, 20 per strike), is checked through `discover` on a constructed `after` run with `lastCombat` set to the bear: its fur is revealed, and no event gives nothing: pass;
- weapon gains by the rows: the stone knife is weaker than 12 and wears longer than 20; the spear hits harder than 12 and wears less than 20; the fang knife beats the stone knife in both numbers: pass;
- binding only on a piece-by-piece weapon: pass.

The own-work check found no defect in the reveal. The gap is the bear's end-to-end run, which is not reached by any test (see **Reach**).

## Walk (walkthrough.md)

The change alters what the player sees in the running product: the Understanding gains the six items when a wolf or a bear is beaten, and the section of credits and the recipes change. The walk is required and was **not performed**: the way to the running product (`npm run local`, a Playwright browser, the loop2-play skill, `.claude/skills/loop2-play/SKILL.md`) was not run, because the handoff asks for focused foreground checks on a machine short of memory and a browser start with a fight would need a long run. Cases, all unchecked with that reason:

| Case | By what | Verdict |
|---|---|---|
| A beaten wolf in a manual run reveals the skin, the fang and the fang knife in the Understanding | browser, Zrozumienie screen | unchecked (no browser run) |
| The beaten bear reveals the fur | browser, a bear fight in play | unchecked |
| The stone knife and the spear appear among the items after the first gathered stone | browser | unchecked |
| The section of credits shows the six icons with their titles and authors | browser, the section | unchecked |
| „Uderz” offers the new weapons once they are in the backpack | browser, the action's target list | unchecked |
| „Napraw — Włócznia” refuses under 10 lost blows | browser, the program editor | unchecked |
| Side observation | — | none recorded |

Visual check (`ui_check.md`): not performed for the same reason, and nothing was screenshot.

## Reach beyond the Change (section 1)

- `src/browser/sim/game.ts` (the reveal's minute): needed to read the reveal in the resolve minute, because the finishing minute was discovered only at `attacked`. Searched for: `together` in `game.ts`, the only place that calls `discover` on the finishing minute.
- `tests/sim/pieces.test.mjs`: its assertions listed the kinds kept piece by piece as only the club; they now list the club and three weapons, and the injected fixture is renamed away from `spear`.
- `tests/view/icons.test.mjs`: its expected lines of the section list the items in the order of the data; the six new lines are added.
- `.runs/task-cycles/katalog-przedmiotow/reports/executor-17-handoff-2.md` read whole, and the first handoff's passages reread.
- Read: `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` whole, as the own-work check requires; `.claude/skills/loop2-play/SKILL.md` lines 1-60 only (for the way to the product, see Walk); `src/browser/view/credit-lines.ts` lines 1-30 (the credits lines are read from the items' rows); `src/browser/sim/understanding.ts` and `game.ts` near the changed lines; `foundations/decisions.md` D-478 (13759-13775) and D-479 (7929-7945) partly; D-480 (7405-7430) partly.
- Not read: `tests/sim/saved-game.test.mjs:1699-1850` (not needed: the failing tests were fixed by the fixture change, and the test passes).

## Other places that state what changed

Not changed (foundation entries are not in my Change; the orchestrator sends them back if it wants them changed):

- `foundations/decisions.md` D-456 *Verification* — "the whole list of the places of the items the data hold now, the dried berry, the mushroom, the firewood, the torch and the herb fitting no slot" — it does not name the six new items; they fit the main hand (three weapons) or no slot (the loot). The statement is about what the tests hold; now the new places are tested in `catalog-loot-weapons.test.mjs`.
- `foundations/decisions.md` D-121 *Verification* — "what reveals the knives, the spear, the clothing, the shield and the loot, which no test holds yet" — the knives, the spear and the loot's reveals are now held by tests, so the sentence is out of date for those.
- `foundations/decisions.md` D-128 *Verification* — "the first beaten attack of a creature as a kind of revealing event, which no test holds yet" — now held (`catalog-loot-weapons.test.mjs`, the bear through `discover`).
- `foundations/decisions.md` D-144 and D-145 *Verification* — "For the stone knife, the spear and the fang knife as weapons ... which no test holds yet" and "For the spear and the knives, which no test holds yet" — now held in part.
- `tests/sim/data.test.mjs` comment of the resource walk — updated by me (in the Change), so not a place left.

Searched for: `poultice|okład z ziół` over the repository, excluding `.the-way`, `.runs` and the decisions file. Found the places in the tests and the item data, all updated or still true.

## Unread material

- `.runs/task-cycles/katalog-przedmiotow/task.md`, `plan.md`, `cycle.md` and the record directory: not read (the handoff forbids them).
- `foundations/decisions.md` D-478 and D-479: only the portions quoted in **Reach**.
- `foundations/decisions.md` D-480: lines 7405-7430 only.
- `tests/sim/saved-game.test.mjs:1699-1850`: not read.

## Searches not found or unclear

- Creature loot: still none in the code (as reported before; the coordinator's answer defers it to slice 18).
- Whether the bear can be beaten in a manual run within the encounter's five minutes: the data (120 health, 20 damage per strike, 3 per kick) do not allow it with the program the tests use; I did not search for a program that beats it.

## Choices made

- Numbers and recipes of the three weapons and the loot's plural forms: see **Rows and choices**. Rejected: a stick in the stone knife's recipe; a repair threshold other than 10 for the spear.
- The `together` condition in `game.ts` now includes a creature beaten in the minute: the alternative was to pass the creature by the event (a new field in `combatEnded`), which would touch `run.ts`'s event type and the saved-game event list; I did not.
- The bear's reveal is tested through `discover` with a constructed run, because no five-minute fight can beat it. Cost if wrong: an end-to-end bear fight is not covered by a test.

## Problems as observed

- No failing run of the new test file was captured before the implementation (see **Checks**). Evidence: the order of my commands. The tests passed on the commit.
- The Prettier fixes rewrapped existing lines of `tests/sim/saved-game.test.mjs` (the `withCatalogItems({...})` calls) and of `tests/view/icons.test.mjs`. Cause: the file lines were longer than the width Prettier allows; the lines were not changed by me otherwise.

## Working copies

None made as copies. The base checkout for the failing-test checks was done in place in the worktree, by `git checkout 983b2c11 -- <files>`, and restored with `git checkout HEAD -- <files>`; the tree is clean at `5e4c8a71`. No logs remain under `.runs/` from this slice.
