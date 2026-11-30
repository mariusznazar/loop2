# Report - executor of Slice 15 („Napraw — {rzecz}”)

**Status:** done with concerns (one concern: the saved game's strict minute list, see "Concerns").

**Commit:** `8ee67cb0` on `task/kamien-i-tluk` (base `d532a9eb`). One commit, added by path.

## Files changed (added / removed lines)

| File | + / - |
|---|---|
| `src/browser/sim/data/actions.ts` | 12 / 0 |
| `src/browser/sim/data/items.ts` | ~19 / 1 |
| `src/browser/sim/data/skills.ts` | 8 / 0 |
| `src/browser/sim/types.ts` | 3 / 1 |
| `src/browser/sim/program.ts` | ~55 / 1 |
| `src/browser/sim/programs.ts` | 1 / 0 |
| `src/browser/sim/run.ts` | ~10 / 2 |
| `src/browser/sim/wear.ts` | 19 / 0 |
| `tests/sim/actions.test.mjs` | ~543 / 1 |
| `tests/invariants/test_program_closed_lists.py` | 6 / 2 |
| `tests/sim/data.test.mjs` | 11 / 0 (not in the slice's *Change*, see "Reaches") |

(`git diff --stat 8ee67cb0~1 8ee67cb0`: 11 files, 684 insertions, 11 deletions.)

## What was made

- `ACTIONS.repair` (label „Napraw”, group `crafting` last in `ACTIONS`, so right after „Wytwórz”; status „Naprawia”; 10 minutes; icon `auto-repair`, title „Auto repair icon”; `itemTargets: { property: "repair" }`; `revealedBy: treeDiscovered toolmaking`).
- The mark of repair in the data of items: `ItemDef.repair?: { uses: { item, count }, blows }`, the club's row `repair: { uses: { item: "rope", count: 1 }, blows: 10 }`; `TargetProperty` gets `"repair"`. The one number `blows` is both the blows given back and the threshold of lost blows (D-145: 10 and 10). No item or word of the game is named in code outside `data/` (the content-identifiers invariant passes).
- `SKILLS.toolmaking.grownBy` gets `{ action: "repair", item: "club" }`; `BRANCHES.repair` („Naprawa”, skill `toolmaking`, `costs: [3]`, `effect: { kind: "action", action: "repair" }`; description „Sznur cofa 10 ciosów zużycia tłuka.” — wording mine, the task gives none).
- `Action` gets `{ kind: "repair"; item }`; `checkAction` takes it among the verbs with a target (`checkTarget` refuses a non-target, a missing item, an unknown item).
- `program.ts`: `actionPrice` case `repair` (the piece of the target's mark; bare verb nothing); `repairRefusal` (order: hand — „w ręku: {rzecz}” / „w ręku: nic”, wear — „za małe zużycie: {n} z {blows} ciosów”, lack — `lacking(...)` = „brakuje 1 × sznur”); `repaired(character, item)` applies it; `worldRefusal` case `repair`. „trwa walka” comes from the existing `combatRefusal` (the action has no combat effect).
- `wear.ts`: `lostBlows`, `repairedWear` (count of the kind lowered by the mark's blows, floor 0).
- `run.ts`: `startActivity` takes the 10 minutes from the row; `landUse` case `repair` uses the piece and lowers the count at the end, and does nothing if the refusal holds at the end; practice goes to `toolmaking` through the existing generic `practiced(... targetItem)`.

## Checks (command, exit code)

Tests written first; before the code `npm test -- tests/sim/actions.test.mjs` exit 1 (14 of 33 failing; failing on assertions — the data hold no „Napraw”, an undefined refusal, no tree — not on a missing import; a few failed with a TypeError on `ACTIONS.repair`/`BRANCHES.repair` and the program check's own „not on the closed list”, and the branch test got a precondition assertion afterwards). One case, „with an empty main hand ... takes nothing”, passed before the code (the action did not exist, so nothing happened); I showed it catches the break by mutation M4 below.

Invariant's test seen failing, before the data: `npm test -- tests/invariants/test_program_closed_lists.py` exit 1 (2 of 4: the valid program with `repair` written into a saved document refused, and the tripwire: the data lacked `repair`); after: exit 0.

Passing after the change:

- `npm test -- tests/sim/actions.test.mjs` exit 0 (35 tests)
- `npm test -- tests/invariants/test_program_closed_lists.py` exit 0
- `npm test -- tests/sim/rule-signs.test.mjs` exit 0
- `npm test -- tests/sim/weapon-wear.test.mjs` exit 0
- `npm test -- tests/sim/skills.test.mjs` exit 0
- `npm test -- tests/sim/rules.test.mjs` exit 0
- `npm test -- tests/sim/data.test.mjs` exit 0 (after the four updates named below)
- `npm test -- tests/invariants/test_content_identifiers.py` exit 0
- all 22 other invariant tests of the part simulation that the part map lists (`test_program_closed_lists`, `_content_identifiers`, `_program_rule_pick`, `_action_in_progress`, `_exploring_reveal`, `_walk_target`, `_program_world_reference`, `_saved_program_edit`, `_streak_program_change`, `_simulation_isolation`, `_simulation_inputs`, `_simulation_randomness`, `_map_run_repeatability`, `_copy_save`, `_move_reach`, `_walk_feasibility`, `_character_team`, `_minute_span_split`, `_map_run_tiles`, `_restart_seed`, `_map_run_layout`, `_player_map_run_pace`): each `npm test -- tests/invariants/<file>.py` exit 0.
- `npm run typecheck` exit 0; `node tests/quality/eslint-size-rules.mjs` "0 functions and files over a threshold in 390 files"; `npx eslint` on the changed `.ts`/`.mjs` exit 0; `npx prettier --check` on them: all formatted; `npm test -- tests/quality/test_quality_invariants.py` exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 11 errors on my first version (a `decision:` quotation must begin a sentence of the decision), fixed (quotes extended to sentence starts), then `0 errors`. This run is both runs of a check that failed and then passed.

Failing tests measured against the base: all of `tests/sim/*.test.mjs` run on the base (`node --test` after `npm run build`) gave 25 failing of 1222, all in `tests/sim/saved-game.test.mjs` (the saved-game slices are later); after my change 25 failing of 1237, the very same 25 names (compared by name, diff empty). So my slice fails no test that passed on the base. Four tests of `tests/sim/data.test.mjs` did fail after the data change and I updated them, since they state the lists the task expressly changes (the group list of the actions, the club's row, the pairs the tree grows, the table of revealing events): each now holds `repair` (a ROWS entry `treeDiscovered toolmaking → repair`, the club's `repair` mark, `{ action: "repair", item: "club" }`, `["repair", "crafting"]`).

Mutations (source changed, built, `tests/sim/actions.test.mjs` run, source restored; final diff identical to the commit): M1 `lost < blows` → `<=` (3 tests fail); M2 count lowered by 9 instead of 10 (4 fail); M3 a repair whose guard fails at the end still spends the rope (1 fails); M4 an empty hand returns no refusal (2 fail). Mutations not killed: removing `Math.max(0, …)` in `repairedWear` — equivalent, the refusal keeps the count at 10 or above.

## Own-work check (section 3)

Requirement most likely unmet: the join of the action with the game's repertoire filter — „Napraw” must be carried out by a character that bought „Naprawa” and passed over for one that did not, when the map run is driven by the game (`advanceMinutes`), not by `stepMinute` alone. Check: the case „through the game a buyer of „Naprawa” puts the club on and repairs it, and a character that did not buy it leaves the club worn”: a knowing game, a program „Załóż — Tłuk”, „Napraw — Tłuk” with a trip plan taking the club and a rope from the chest, wear 12; 12 minutes on Skraj lasu: buyer — club in the hand, wear 2, rope 0; non-buyer — club in the hand, wear 12, rope 1. It passed at once (first run exit 0). Second: the order of refusals with the hand empty/other/worn below 10/no rope together (table of 11 cases) — passed.

## Walkthrough (`walkthrough.md`)

The change alters what a user sees in principle: the existing, data-driven pick of the rule panel will list the cell „Napraw” in „Wytwarzanie” and its target „Tłuk” for a character that holds the tree and the branch, with the new refusals at a rule. I did **not** run the product in a browser: a player reaches the tree only after gathering fibre and moss and making the rope and the club, and buys „Naprawa” with 3 points that need 35 practice of the tree — no quick way in the running game, and the view slices of the plan own that screen. Cases:

| Case | By what | Verdict |
|---|---|---|
| a rule „Napraw — Tłuk” is carried out by a buyer of the branch and passed over for another character, driven by the game | the built simulation through `advanceMinutes` (the layer below the screen) | right |
| the cell and the target pick „Napraw”/„Tłuk (1 sznur)” in the rule panel | browser | unchecked: not reachable cheaply (see above); the view's tests are later slices' |
| the reason text at a rule in the rule panel | browser | unchecked, same reason |
| side observation | — | `MINUTE_KINDS` of the saved game (see Concerns) |

What I did not check: any screen; the saved game with a run in progress (below).

## Reaches beyond the dispatch

- `tests/sim/data.test.mjs` edited (4 tests, 11 added lines + a `decision:` line): not named in the slice's *Change*; those tests failed after my data change and passed on the base, so they are my slice's failing checks.
- Read beyond the *Read*: D-379 (whole entry; it names the branch and its price), D-121 (the line that reveals „Napraw”), D-193 (practice of an effect), `src/browser/sim/understanding.ts` (reveal and repertoire), `src/browser/sim/run-record.ts`, `tests/sim/tree-entry.test.mjs`, `tests/sim/pressure.test.mjs`, `tests/sim/weapon-wear-runs.test.mjs`, `tests/invariants/test_content_identifiers.py` header; `walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/SKILL.md` (first 120 lines). D-379 and D-121 would have been worth naming in the plan's *Read*.

## Concerns

1. **Saved game.** `MINUTE_KINDS` in `run-record.ts` is the list of the ordinary actions of the data, and the load of a saved game requires exactly those keys in `minutesByAction` (`fields(read.minutesByAction, MINUTE_KINDS)`). The new action adds the key `repair`; a document written before this commit has no `repair: 0` and is refused, and the hand-written `RUN_RECORD` of `tests/sim/saved-game.test.mjs` (line ~877) lacks it. No test that passed on the base fails because of it (the saved-game tests that hold such records already fail on the base for the reasons of the later saved-game slices), but the slice that repairs `saved-game.test.mjs` and bumps the document's version must add `repair: 0` to those records and decide the version question (an old document is refused as shape, not read). Not changed here: `saved-game.ts` is not in my *Change*.
2. The view slices will find `„Napraw”` already in `ACTIONS` (typecheck passes with no change of any view file; no exhaustive `Action` switch there broke).
3. Branch description „Sznur cofa 10 ciosów zużycia tłuka.” is my wording; the 10 stands in it as text beside `blows: 10` of the row.

## Choices

- The mark of repair is one object `repair: { uses, blows }` of the item row (the piece, and the blows that are both the count given back and the least lost), rather than three marks; a later item of the tree needs a row of data only. Rejected: a number `10` in the action's row — then an item with another repair could not give its own. Cost if wrong: a second field in the row and the refusal text reading it.
- The repair's refusal and `repaired` live in `program.ts` next to `equipRefusal`/`equipped`, the count's arithmetic in `wear.ts`. Rejected: all in `wear.ts` (needs the private `lacking` and `itemName` of `program.ts`).
- An item with no mark is not defended against in `repairRefusal` (`!`), as `craft` does with its recipe: the program check allows only targets.
- No size move was needed: `program.ts` and `run.ts` stay under the thresholds (`eslint-size-rules`: 0 over).

## Working copies

`.runs/executor-15/` (the baseline lists of failing tests, outputs of runs, backups of three source files for the mutations, a helper script) — removed before return. No worktree, clone or browser made.

## Unread material

`foundations/part_map.md:34-65` read as lines 30-70; the Read's `foundations/invariants.md:364-373` read as 360-379; `task-frozen.md` passages came word for word in the handoff and the file itself was not opened; `src/browser/sim/programs.ts:181-232` read whole range and more. Everything else the handoff names was read whole (`guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `testing.md` in several reads; decisions D-145, D-380, D-363, D-290, D-196, D-309, D-457 at the ranges given; D-197 was not read — it is `Obchód`, which my work does not touch).

## Searches not found or unclear

- The plan names no property name for the mark of repair and no id for the branch: I chose `repair` for the item's mark, the action and the branch (matching `pressure`/„Ucisk”); the later slices (view, saved game, balance) that name them should use these.
- The task and decisions give no text for the branch's description; see Concerns 3.
- Where `WIELDING_SLOT` ("mainHand") may stand for „ręka główna” in the repair is not stated; I used it as the strike does.
