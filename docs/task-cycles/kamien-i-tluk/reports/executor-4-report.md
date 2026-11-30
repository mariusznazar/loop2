# Report - executor of Slice 4 („Uderz — {rzecz}”)

**Status:** done with concerns (the concerns are listed at the end; none blocks the slice).

**Commit:** `ad04985d` on `task/kamien-i-tluk` (base `0a0a1ce7`), one commit, added by path, not pushed.

## Files changed (lines added / removed)

| File | + / - |
|---|---|
| `src/browser/sim/types.ts` | `Action` gets `{ kind: "strike"; item: ItemId }` in place of `strikeWithStick`; `CombatVerbKind` key renamed; a comment on `refill` follows (9 lines in all) |
| `src/browser/sim/data/actions.ts` | the row `strikeWithStick` becomes `strike` (label „Uderz”, `itemTargets: { property: "weapon" }`, `combat: { strikes: "target" }`); `CombatEffect` loses `item` of the damage form and gains `{ strikes: "target" }` (23 lines in all) |
| `src/browser/sim/data/items.ts` | `ItemDef.weapon?: { damage }`, `TargetProperty` gains `"weapon"`, stick `weapon: { damage: 6 }`, club `weapon: { damage: 12 }` (11) |
| `src/browser/sim/data/skills.ts` | „Walka bronią jednoręczną” grown by `{ action: "strike" }` (no item: every target); „Mocniejszy cios” effect on `["strike"]` (5) |
| `src/browser/sim/program.ts` | `combatItem` gives the target of a strike; new exported `combatDamage`; `combatRefusal` gives „w ręku: {rzecz}” through the new `otherInHand` before „brakuje 1 × {rzecz}”; `worldRefusal` and comments follow (62) |
| `src/browser/sim/programs.ts` | `strike` joins the verbs checked with `checkTarget`; `strikeWithStick` leaves the closed list (3) |
| `src/browser/sim/combat.ts` | damage from `combatDamage` plus the bought ranks; practice given with the item (21) |
| `src/browser/sim/saved-game.ts` | only the key of `COMBAT_VERBS` (2); `SAVED_GAME_VERSION` untouched |
| `tests/sim/combat.test.mjs` | 9 new cases, 2 existing cases moved to the new action, the `decision:` line of D-145 dropped (275) |
| `tests/sim/reference-programs.mjs` | `strike = { kind: "strike", item: "stick" }` (2) |

Total of the commit: 10 files, 371 insertions, 42 deletions. `src/browser/sim/action-targets.ts` needed no change (it reads `itemTargets` from the data).

## Checks (command, exit code)

| Check | Result |
|---|---|
| `npm test -- tests/sim/combat.test.mjs` after the code | exit 0, 20 of 20 pass |
| the same new cases before the code, run on the base build (`node --test tests/sim/combat.test.mjs`, dist of the base) | the 9 new cases and the 2 moved ones fail, each with `TypeError: Cannot read properties of undefined` (the kind `strike` is not on the base's list). They did not reach an assertion: a temporary row `strike` on the base does not compile (the `Action` union and a type of `understanding.ts` name the kinds), so the test could not be made to fail at an assertion without writing the code itself |
| `npm test -- tests/balance/agreement.test.mjs` | exit 0, 12 of 12 pass (the reference programs fight as before) |
| `npm run typecheck` | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, "0 functions and files over a threshold in 387 files" |
| `npx eslint` on the 10 changed files | exit 0 |
| `npx prettier --check` on the 10 changed files | exit 0 (after `prettier --write` on `combat.ts` and `combat.test.mjs`; the first check had failed on those two) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1 as before the slice; no line concerns `tests/sim/combat.test.mjs` or a file of this slice; the lines left are the `D-145` and `D-121` quotations of other slices' test files |
| every `tests/sim`, `tests/balance`, `tests/view` and `tests/*.test.mjs` file, one `node --test` each on the built dist | 24 files fail, listed below with their result on the base |
| `tests/invariants/test_*.py` of the simulation part: program_closed_lists, program_rule_pick, action_in_progress, content_identifiers, saved_program_edit, streak_program_change, copy_save, program_world_reference, walk_feasibility (`python -B scripts/test.py <file>`) | only `test_program_closed_lists.py` fails (announced for Slice 5); the other eight pass |

### Failing test files after the slice, with the result on the base `0a0a1ce7`

The base was a worktree of `0a0a1ce7` with `node_modules` joined by a junction, built there; each file was run there.

| File | After the slice | On the base | Announced for |
|---|---|---|---|
| `tests/sim/campfire.test.mjs`, `tests/sim/pressure.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/sim/gear-condition.test.mjs` | fail | pass | Slice 7 |
| `tests/sim/previous-programs.test.mjs` | fail | pass | Slice 5 |
| `tests/sim/data.test.mjs`, `tests/sim/encounters.test.mjs`, `tests/sim/gear-combat.test.mjs`, `tests/sim/skills.test.mjs`, `tests/sim/rule-signs.test.mjs` | fail | pass | Slice 6 |
| `tests/sim/gear-combat-wear.test.mjs` | fail | pass | Slice 13 |
| `tests/view/rule-editor.test.mjs`, `tests/view/tabs-area.test.mjs` | fail | pass | Slice 9 |
| `tests/view/combat-line.test.mjs`, `tests/view/gear-words.test.mjs` | fail | pass | Slice 23 |
| `tests/view/chronicle.test.mjs` | fail | pass | Slice 24 |
| `tests/view/program-editor.test.mjs`, `tests/view/gear-editor.test.mjs` | fail | fail | Slice 8 |
| `tests/sim/saved-game.test.mjs` | fail | fail | Slice 16 (already failing) |
| `tests/view/icons.test.mjs` | fail | fail | Slice 19 (already failing) |
| `tests/sim/action-targets.test.mjs`, `tests/sim/repertoire.test.mjs`, `tests/view/gear-rule-panel.test.mjs`, `tests/view/item-verb-panel.test.mjs` | fail | fail, the same failing cases (checked by diffing the names and the first error line of each) | not named by the plan; they fail on the base for the club and the rope joining the pick of „Wytwórz” and „Załóż” and the tree of simple tools (`craft is closed with no predisposition`, `expected ["Patyk","Opatrunek"], got ["Patyk","Tłuk","Opatrunek"]`, `expected craft bandage, got craft rope`) |

`tests/sim/actions.test.mjs`, `tests/sim/run-record.test.mjs`, `tests/view/body-blow.test.mjs` and `tests/view/scene-picture.test.mjs`, which the plan announces as left failing, pass after the slice (and on the base). A test that passes on the base and fails after the slice and is not announced: none.

## Own-work check

- **The requirement most likely unmet:** To do 5 — „Uderz — {rzecz}” takes its weapon from the main hand, the empty hand takes the named piece from the backpack, with another weapon in the hand it is not carried out and its reason is „w ręku: {rzecz}”, the weapon's damage is the weapon's data's plus the ranks of „Mocniejszy cios”, and both weapons grow „Walka bronią jednoręczną” (Settlements 6, 7, 8). The likely misses were: the reason order (state of the hand before the lack), a refill that takes the wrong weapon or swaps one, a damage that reads a constant of the code instead of the data, and a program check that accepts a target that is no weapon.
- **The checks written:** the new cases of `tests/sim/combat.test.mjs`, each with its expected values written out from D-144 and the wolf's numbers (24 health, bite 7): club 12 (two strikes, 86 health left, damages [12, 12], wolf [12, 0]); one and two ranks of „Mocniejszy cios” on the club (14, 16) and one and four on the stick (8, 14); practice 4 for four stick strikes and 2 for two club strikes; the two refusals with the other weapon in the hand („w ręku: tłuk”, „w ręku: patyk”), each with the other weapon in the backpack, the hand and the backpack unchanged and the next rule (kick) taken; the lack („brakuje 1 × tłuk”, „brakuje 1 × patyk”), the club in a pocket not taken, and the state of the hand before the lack; the refill of the named weapon (club and stick) into an empty hand with the other weapon left in the backpack; a made-up weapon laid on `ITEMS` (20 damage) becoming a target and dealing 22 with one rank; the program check accepting stick and club and refusing none, the rope, stone, bandage, berry, an unknown item, a number and the old kind; `actionPrice("strike", …)` giving no pieces and no nature energy.
- **What it showed:** all 20 cases of the file pass after the code (the new cases failed before it, see Checks). The test of the weapon laid on the data is the one that catches a damage written into the code of combat; the table of refusals is the one that catches the reason order.
- **Mutations in the head:** damage hard-coded for the stick — the club and made-up-weapon cases fail; „Mocniejszy cios” left to the stick — the club rank cases fail; reason order swapped — the fourth row of the lack table fails; refill of the first weapon found in the backpack — the refill table fails; a check accepting any item — the refusal list fails; `practiced` called without the item — equivalent (a pair with no item covers every target), no test for it, and none is needed. Not protected by a test of this slice: the key of `COMBAT_VERBS` in `saved-game.ts` (see Concerns, no. 1); `otherInHand` giving „w ręku” for a non-strike action is not tested either (it returns null for any action whose effect is not `strikes`, and the pressure tests of Slice 7 hold the refusals of „Ucisk”).
- **Walkthrough (`walkthrough.md`):** not performed. The change alters what the game does in combat, but no screen reaches it in this intermediate state of the branch: the program editor, the line of combat and the chronicle still read the old kind (the view slices 8, 9, 23 and 24 follow, and their tests fail until then), and the saved game refuses every document on the base and after the slice (I probed `loadSavedGame` on a new game on both builds, `ok: false`), so the game cannot even be loaded in the browser to reach a strike. Cases a walk would hold (a strike with each weapon in a real map run, the editor's pick of „Uderz”) stay unchecked until those slices: the tool is not missing, the screens are.

## Choices made, with the way rejected

1. **The combat effect of the strike is `{ strikes: "target" }`**, the damage read by `combatDamage` from the weapon's row (`ItemDef.weapon.damage`). Rejected: keeping the damage on the action row (`{ damage, item }`) with a table per weapon — the damage of a weapon would stand in the code's data of actions and not in the item's row (D-144 says "the damage the weapon's data give"). Cost if wrong: one more field to move between two data files.
2. **„w ręku: {rzecz}” names any other item in the main hand**, not only another weapon: the data have no item that fits the main hand and is no weapon, so the two readings give the same result today. D-380 says "another weapon". Rejected: a check of `weapon` on the held item before naming it — an item in the hand that is no weapon would then fall through to „brakuje 1 × {rzecz}”, which is false as the hand is not empty. Cost if wrong: one condition in `otherInHand`.
3. **Status text of the row is „Uderza”**, with no weapon in it (the old text was „Uderza patykiem”): the view adds the target for the other verbs of this kind („Opatruje”, „Zakłada”). The line of combat in `combat-line.ts` prints `ACTIONS[...].status` for the strike, so Slice 23 decides how the weapon is named there. Rejected: keeping „Uderza patykiem” (false for the club).
4. **The description „Większe obrażenia patykiem” of the branch „Mocniejszy cios” and its preview base 6 stay**: `tests/view/character-skills.test.mjs`, which passes now and is in no slice's announced list, expects both. See Concerns, no. 2.
5. **The failing run of the new tests was recorded on the base build**, not at an assertion: see Checks (a stub of the row does not compile).
6. **The line `decision: D-145 "A stick stays in the main hand after a strike, with its condition unchanged."` of `tests/sim/combat.test.mjs` is dropped**, as the handoff allows: D-145 no longer holds the sentence; the test still asserts the stick staying in the hand, which D-457 and D-144 cover. D-145 now holds the wear of weapons (Slice 13), which this slice does not touch; the comment of `withPiece` that cited it no longer does.
7. The test of `actionPrice` carries no `decision:` line: no sentence of a decision says the strike has no price now (the sentence of D-145 that did is gone); the plan's Goal gives it.

## Reaches beyond the dispatch

- `src/browser/sim/run.ts:120-190` and `:340-383` (read, not changed): to see that no combat verb stands in the switches of the ordinary actions, so the rename touches nothing there.
- `src/browser/sim/data/gear.ts` (read whole), `src/browser/sim/character.ts` (read whole): `WIELDING_SLOT`, `GEAR_PLACES`, `fitsSlot`.
- `tests/sim/gear-combat.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/sim/action-targets.test.mjs`, `tests/view/combat-line.test.mjs` (parts): to learn the fixtures' shape and what the view tests expect of the strike's status.
- `.the-way/elements/decisions/template.md` (the section "Verification"): for the form of the `decision:` line.
- `foundations/decisions.md` D-145 (whole entry): to resolve the `decision:` line at `combat.test.mjs:46`.
- `package.json`, `scripts/build.mjs`, `scripts/test-node-file.mjs`: to run the focused checks.

## Working copies

- A worktree of the base `0a0a1ce7` at `.runs/executor-4/base` (with `node_modules` joined by a junction, removed with `rmdir` before the worktree so that the junction's target stayed), made to measure the failing tests on the base: removed with `git worktree remove --force`, then `git worktree prune`; `git worktree list` no longer shows it, and `node_modules` of the task's worktree is intact.
- Scripts and result files in `.runs/executor-4/` (a probe of the saved game, lists of passing and failing files): removed with the directory. Their results are in this report.

## Unread material

- `src/browser/sim/saved-game.ts` (1558 lines): read lines 255-370 and 700-830 (the closed list of combat verbs, `program`, `action`, the activity and the turn of the character); the rest unread. Only the key of `COMBAT_VERBS` changed.
- `src/browser/sim/types.ts` (598 lines): read lines 30-200; the rest unread.
- `src/browser/sim/programs.ts` (884 lines): read lines 1-420; the rest unread (a search of the file for the other verbs found no other place that names the kinds).
- `src/browser/sim/data/skills.ts` and `src/browser/sim/skills.ts`: read whole.
- `guidelines/testing.md`: read whole in four reads.
- Foundation entries D-144, D-150, D-379, D-380, D-443, D-456, D-457, D-290 and the invariant `program-closed-lists`: read whole at the ranges the handoff gives (D-290 for the pick, which this slice does not change: the pick follows from `ACTIONS` and the data in Slice 8).
- `.runs/task-cycles/kamien-i-tluk/task-frozen.md`: the three passages the handoff copies; the file was not opened.
- `foundations/part_map.md:34-65`: read.

## Searches not found or unclear

- The failing run of the new tests at an assertion: a temporary stub could not be made (types); see Checks.
- `tests/sim/rules.test.mjs` ("checks the source text of the sources") passes after the slice; I did not look for a rule it holds about the strike.
- The cause that `loadSavedGame` refuses every document on the base (even `savedGame(newGame())` after a JSON round trip): not diagnosed; it is Slice 16's (the version and the item list), as the plan says the saved-game test is already failing.

## Concerns and questions for the orchestrator

1. **The key `strike` of `COMBAT_VERBS` in the trust boundary `saved-game.ts` is guarded only by the type check** (`Record<CombatVerbKind, true>`: a missing or extra key stops the build) and by no running test, because the saved game cannot be loaded at all in this state (see above). The cases that matter — a combat record holding `strike` with a weapon loads, one with `strike` and no target, with the rope or with the old kind is refused as `shape`, and a `strike` as the current activity is refused — belong to `tests/sim/saved-game.test.mjs` of Slice 16; I would make sure that slice names them. Not repeated here: the file is outside this slice's *Change*.
2. **The branch „Mocniejszy cios” still reads „Większe obrażenia patykiem” and its preview counts from 6** (`src/browser/sim/data/skills.ts:205-208`); the view test `tests/view/character-skills.test.mjs:125-132` expects the words and „teraz 12 obrażeń” for three ranks. D-379 says „+2 damage of a blow with any weapon”. Recommended: a later slice that touches the view of the skills rewrites the description (for example „Większe obrażenia bronią”) with its test; changing it here would break a passing test outside the slice.
3. **`GEAR_PLACES.mainHand.refill` in `src/browser/sim/data/gear.ts:20` still says „bierze patyk z plecaka do ręki”**, a text the chronicle prints for a refill; with the club that sentence is wrong. It is outside this slice's *Change*; Slice 24 (chronicle) or Slice 23 (words of the gear) should read the weapon from the action. The comment of `WIELDING_SLOT` there still names „Uderz — patyk” too.
4. **The status „Uderza”** (choice 3): `src/browser/view/combat-line.ts:93` prints `ACTIONS[...].status` for the strike, so until Slice 23 the line reads „Mag uderza” with no weapon.
5. The pre-existing failures of `action-targets`, `repertoire`, `gear-rule-panel` and `item-verb-panel` (table above) are in no slice's list; the plan may want to assign them (the verbs „Wytwórz” and „Załóż” and the tree of simple tools — Slices 6 to 9).
