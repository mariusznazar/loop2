# Executor report — slice 17 of the task katalog-przedmiotow

## Status

`returned`

No code, no diff, no commit. The branch `task/katalog-przedmiotow` stays at the base `983b2c11`, which is the head of the worktree. The slice's *Goal* rests on the loot of a beaten attack, and the code has no such loot. The slice's *Change* gives no file for it. Section 5 of the method (the change needs a choice the task, spec and foundation leave open) and the structural case of `slice.md` ("the plan assumes something that is not there") both apply. Details and the questions are below.

## Files changed

None. Added and removed line counts: 0 and 0.

## Commits

None.

## Checks

Run on the base (`983b2c11`, unchanged worktree), in the foreground, one file per call:

- `npm test -- tests/invariants/test_icon_credits.py`: exit 1. Result: `FAIL: test_credits_section_credits_each_icon_file`. The check reports `animal-hide.svg` and other icon files that the credits section does not credit. This is the failing test that the slice's *Goal* names as repaired by slice 17 (the new items' icons are not credited yet). The other two tests of that file ran and passed.
- `npm test -- tests/view/icons.test.mjs`: exit 0 on the base. The handoff says Slice 16 left this test failing; this run does not confirm that. The orchestrator should look at it before it relies on the claim.

Checks not run, with the reason:

- `npm test -- tests/sim/catalog-loot-weapons.test.mjs` (written first): not written, because the method returns without code here.
- `npm test -- tests/sim/data.test.mjs`, `tests/sim/discovery.test.mjs`, `tests/sim/weapon-wear.test.mjs`, `tests/sim/pieces.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/loop.test.mjs`, `tests/invariants/test_content_identifiers.py`, `tests/quality/test_mutation_test_selection.py`: not run, because nothing changed, so a run would show the base only. They are needed when the slice is made.
- `python -B .the-way/elements/common/foundation_check.py`: not run, for the same reason.
- `npx prettier --check`: no TypeScript or JavaScript file was changed.
- The full gate `npm test` with no file: not run, as the handoff forbids.

## Own-work check (section 3)

Requirement, from the slice's *Goal*: the first beaten wolf reveals the wolf's skin and fang, read in the minute the turns resolve, "whether or not the backpack has room for its loot" (Choice C7, D-128, D-480). That clause presumes that a beaten creature's loot enters the backpack.

Check: search the simulation for creature loot.

- `grep -n -i "loot" src/browser/sim/data/creatures.ts`, and a search of `src/browser/sim` for loot. Creature rows have no loot field. The creature row type `CreatureDef` (`src/browser/sim/data/creatures.ts`) has `name`, `nameWith`, `icon`, `iconTitle`, `revealedBy`, `health`, `strikeDamage`, `rules`.
- `combat.ts`, `run.ts` and `game.ts` name no creature loot. `game.ts:1003` and `loop.ts:379` call `tripLoot`, which reads `run.bringPlan` and is the loot a map run brings out of the chest (`src/browser/sim/trip.ts:113`), not the loot of a creature.

What it showed: the backpack room for a creature's loot cannot be tested, because no creature loot exists. The reveal itself does not need the loot: the reveal can be keyed on `combatEnded` with outcome `creatureDefeated` (`src/browser/sim/run.ts`, the finish-minute branch) and on `lastCombat.creatureId`. The loot delivery is a separate change, and the slice's *Change* list has no file for it.

## Walk (walkthrough.md)

No walk. No code was made, so no behaviour a user sees changed. I did not read `.the-way/task-cycle/change/walkthrough.md`, since the change alters nothing.

## Reach beyond the dispatch (section 1)

- `foundations/decisions.md:7405-7430` (D-480, found by a search for `D-480` and `łup|loot` in the decision log). Read: the head and the *Verification* (lines 7405-7430). Not read: its *Rationale* and *Rejected*. Why: D-128 and D-121 cite D-480 for the loot, and the loot is the reason of the "room" clause.
- `src/browser/sim/understanding.ts:360-476` and `:573-600` (`happened` and `discover`), `src/browser/sim/run.ts:100-135` and `:820-870`, `src/browser/sim/game.ts:905-1003`, `src/browser/sim/combat.ts:272-280`, `src/browser/sim/data/creatures.ts`, `src/browser/sim/data/items.ts`, `src/browser/sim/data/revelations.ts`, `src/browser/sim/trip.ts:113`. Why: to find where a reveal of the beaten kind would enter and whether creature loot exists. Read whole: `data/items.ts`, `data/revelations.ts`, `data/creatures.ts`. Read in part: the others, at the lines above.
- `src/browser/sim/data/skills.ts` was not read; this is the Change's file, and nothing in it was needed for the return.

## Other places that state what changed

None. Nothing changed.

## Working copies

None made by me as a copy. Two check logs were written under `.runs/` in the worktree for the two icon checks and removed after each run (`.runs/executor-17-icon-credits.log`, `.runs/executor-17-icons.log`). No worktree was made, so no `git worktree remove` is needed.

## Defects left uncorrected

None observed in the code I read, beyond the gap below.

## Unread material

- `.runs/task-cycles/katalog-przedmiotow/task.md` passages: not read; the handoff copies them word for word, and I used the copies.
- `.runs/task-cycles/katalog-przedmiotow/plan.md`, `cycle.md` and the other handoffs or reports of the record directory: not read, as the handoff forbids.
- `foundations/decisions.md` D-478 and D-479: not read (not in the Read list).
- `foundations/decisions.md` D-480: only lines 7405-7430 (see Reach).
- `tests/sim/saved-game.test.mjs:1699-1850`: not read.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read; see Walk.
- Read whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`; `foundations/decisions.md` D-121 (8084-8170), D-128 (8333-8381), D-249 (9924-9950), D-144 (7175-7229), D-145 (7231-7289), D-456 (13466-13480), D-469 (13641-13654); `foundations/glossary.md` Understanding (123-128) and beaten attack (168-172); `foundations/invariants.md` content-identifiers (236-247), loop-run-knowledge (1178-1187), mutation-test-selection (618-627); `foundations/part_map.md` simulation (34-65). The rows of *Foundation entries* and the passages of the task were taken from the handoff.

## Searches not found or unclear

- Creature loot (a loot field on `CreatureDef`, a delivery of loot into the backpack at a beating, or a chronicle line for it): not found in `src/browser/sim`, `tests/sim` or `src/browser/view`.
- Whether `tests/view/icons.test.mjs` fails on the base: not confirmed (exit 0).

## Questions for the orchestrator

1. Where does the loot of a beaten attack come from in this cycle? D-480 (already written) says a beaten wolf leaves 1 skin and 1 fang, a beaten bear 1 fur, as counted pieces that enter the backpack at the beating. The code does not do it, and this slice's *Change* gives no file for it. The slice's *Goal* assumes it.
   - a. Keep slice 17 to its *Change*: add the `beaten` revelation kind (`revelations.ts`), read it in `understanding.ts` on `combatEnded` with `creatureDefeated`, add the six rows, and leave the backpack loot and the "room" clause to the slice that adds the loot. Cost: until that slice, a beaten wolf reveals the skin and fang, but no skin or fang ever enters the backpack, so the fang knife and the hide shield cannot be made in play. The "room" clause is then not tested in this slice. My recommendation.
   - b. Add the loot to slice 17: `creatures.ts` gets a loot row (wolf: 1 `wolfHide`, 1 `wolfFang`; bear: 1 `bearFur`), `run.ts` delivers it at the resolve minute with the backpack's cap, and the chronicle gets its entry (D-340). Cost: the Change grows beyond the ten files listed, into the combat resolve, the saved-game record and the browser-view chronicle (a second part, `browser-view`). That is likely more than one slice can hold (section 5, "more than you can hold").
   - The orchestrator answers from D-480 and the plan. I did not read the plan (handoff rule), so I do not know which slice, if any, the plan gives the loot to. If a later slice gives it, option a is the one to take.
2. The handoff says `tests/view/icons.test.mjs` is left failing by Slice 16. On this base it exits 0. Confirm whether the claim is right before the slice is re-dispatched.

## Choices made

None; nothing was made.

## Problems as observed

- Evidence: the grep in the own-work check (no creature loot in `src/browser/sim`), and the icon test failure on the base (`animal-hide.svg` and others not credited). Cause of the loot gap: verified by the grep; I did not verify why the plan places the loot where it does, since I did not read the plan.
