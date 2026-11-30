# Executor 13 report - Slice 13 (Each strike wears its weapon, and a weapon breaks at its limit)

**Status:** done with concerns

The concern: three test files outside this slice's *Change* fail after the slice, and they fail on the slice's base the same way. None of them fails because a weapon now breaks. Details are under "Tests outside the slice".

## Files changed and commits

Commit `4869d5b1` on `task/kamien-i-tluk`, base `14e53521e6f2529ada04030a2bcbbf6fa58848c5`. Files were added by path.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/wear.ts` | 46 | 7 |
| `src/browser/sim/combat.ts` | 26 | 4 |
| `tests/sim/weapon-wear.test.mjs` | 288 | 23 |
| `tests/sim/gear-combat-wear.test.mjs` | 12 | 8 |

What changed:
- `wear.ts`:
  - `isWeapon(item): item is WeaponId` is new; `weaponItems` now uses it.
  - `blowLimit(skills, weapon: WeaponId)` takes a weapon type, which is Minor 1 of Slice 12's review. Its runtime guard for a missing weapon row stays, because `ITEMS` is typed as `Record<ItemId, ItemDef>`.
  - `struck(character, weapon, slot)` is the rule. It adds one blow to the weapon's kind. If that blow reaches `blowLimit(character.skills, weapon)`, it empties `slot`, sets the kind's count to 0 and returns `broke: true`. A slot that does not hold the weapon throws, as a fault of the caller.
- `combat.ts`:
  - The new helper `afterBlow` calls `struck` for an action whose item is a weapon. A kick, which uses no item, comes back unchanged.
  - `afterBlow` is called in the strike branch after the damage and after `withPiece`. So in one turn the hand is refilled first, then the blow lands, then the weapon may break.
  - `broke` is set only in that branch, so only strike turns carry the mark. That is what Slice 12's load requires.
  - The doc comments say this. The sentence "The piece of a strike stays in the hand after it" is gone.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/weapon-wear.test.mjs`, new cases written first, before the code | 1. Five failing cases, each an `AssertionError` on wear, broke or acts (log: `reports/executor-13-logs/red-weapon-wear.log`) |
| `npm test -- tests/sim/weapon-wear.test.mjs` after the code | 0 (12 pass) |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` on the base | 1. The case at :153 fails with `TypeError ... 'alsoInCombat'`, because the test uses the old kind `strikeWithStick`. This slice's *Goal* names that change. |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` after | 0 (10 pass) |
| `npm test -- tests/sim/combat.test.mjs` | 0 (base 0) |
| `npm test -- tests/sim/encounters.test.mjs` | 0 (base 0) |
| `npm test -- tests/sim/gear-combat.test.mjs` | 0 (base 0) |
| `npm test -- tests/sim/pressure.test.mjs` | 0 (base 0) |
| `npm test -- tests/balance/agreement.test.mjs` | 0 (base 0) |
| `npm test -- tests/sim/rules.test.mjs` (asked by the orchestrator) | 0 (base 0) |
| `npm run typecheck` | 0 |
| `npx eslint` on the 4 changed files | 0 |
| `npx prettier --check` on the 4 changed files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 ("0 errors") |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |

I also ran these files after the change, because they exercise strikes. All exited 0:
- tests/sim: `skills`, `rule-signs`, `gear-condition`, `acceptance`, `first-map-balance`, `judging`, `new-account-first-pass`
- tests/balance: `progression`, `loop`, `gear`, `campaign`
- tests/view: `body-blow`

Simulation invariants this change can reach, after the change:

| Command | Exit |
|---|---|
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `npm test -- tests/invariants/test_map_run_repeatability.py` | 0 |
| `npm test -- tests/invariants/test_action_in_progress.py` | 0 |

Not run: the full `npm test`, which belongs to the cycle (handoff, "The gate").

### Tests outside the slice that fail (measured on the base)

| Test file | After the slice | On the base `14e53521` | Cause seen |
|---|---|---|---|
| `tests/sim/saved-game.test.mjs` | 1 (28 pass, 25 fail) | 1 (28 pass, 25 fail; the same cases) | The current-version documents of its fixtures still hold `strikeWithStick` (lines 199, 305, 420, 442, 456, 466 and others), and the load refuses them as `shape` |
| `tests/view/combat-line.test.mjs` | 1 (case at :22) | 1 (the same case) | `TypeError ... reading 'status'` in `combat-line.js`, an old action kind |
| `tests/view/chronicle.test.mjs` | 1 (cases at :304 and :341) | 1 (the same two) | `TypeError ... 'combat'` in `refillWords` and `... 'alsoInCombat'` in `combatRefusal`: a program with `strikeWithStick` |

The logs of both runs are in `.runs/task-cycles/kamien-i-tluk/reports/executor-13-logs/`.

These failures are not this slice's fault: they come from the earlier rename of the strike, not from breaking. I did not find a test outside the *Change* that fails because a weapon now breaks.

One thing to watch for whoever owns `saved-game.test.mjs`: the fixture of the current version (comment at :347, "the four strikes of the combat below that hit") will now wear its stick by 4 blows. Its counts start at 0, so nothing breaks, but the document's expected `wear` must match a fight that wears the stick.

## Own-work check

**The requirement most likely unmet:** a real fight in which a weapon breaks leaves a game state that the saved game writes and loads back whole: the break mark, the empty hand and the count of 0 on a strike turn. This is where this slice meets Slice 12's strict load.

**The check:** a one-off node script under `.runs/executor-13/`, now removed. It resolved real fights with the stick in the hand at `blows - 1`, put the result into the map run's character the way `finishMinute` does, then ran `savedGame` → JSON → `loadSavedGame`. There were three cases: a break with a stick in the backpack, a break with none left, and no break.

**What it showed:**
- Break with refill: broke `[true,false,false,false]`, hand `stick`, wear `{stick:3, club:0}`, load ok, marks kept.
- Break with none left: hand `null`, wear `{stick:0, club:0}`, load ok, marks kept.
- No break: wear `{stick:4}`, load ok.

An earlier version of the script built the run at minute 0 with `resolveMinute: 1` and `current: null` and stepped it through `stepMinute`. Its document was refused as `shape`, and the control without a break was refused the same way. So the refusal came from how that script built the document, not from the break. The script's own output showed the break and refill working through `stepMinute` (broke `[true,false,false,false]`, refill `[false,true,false,false]`, map run character wear `{stick:3}`).

**Mutations I checked in my head, each caught by a case in `weapon-wear.test.mjs`:**
- `<` changed to `<=` in the limit. The break would come a blow late, at the third strike instead of the second.
- The emptying of the slot left out. The gear assertion `EMPTY_GEAR` fails.
- The count not reset after a break. `wear.stick` equals 0 fails.
- `broke` not passed on. The marks assertions fail.
- The limit ignoring the skills. The case with a rank of „Mocne wiązanie” fails.
- The blow worn before the refill. `combatPiece` finds no piece, nothing wears, and the "fresh" case fails.
- The wrong kind worn. The club and stick counts fail.
- A kick or „Ucisk” counted as a blow. The case for kick, dodge and „Ucisk” fails.

`src/browser/sim/` is a part for which the testing guidelines adopt StrykerJS, so the reviewer runs the mutation tool.

## Walkthrough

No walk was made. A player of the running product will see weapons break: the stick and the club vanish from the hand in fights. But the chronicle entries for a break and a refill, and any part of the screen that shows the counts, belong to other slices. I did not read `walkthrough.md`, and I made no browser walk. The orchestrator should decide whether a walk is needed at the slice that puts the break on the screen.

## Choices

- **Where the break logic sits.** `struck` sits in `wear.ts` and takes the slot, which `combatPiece` gives. The other way was to have `wear.ts` return only the new count and have `combat.ts` empty the hand. I rejected it because the plan says the rule stands in `wear.ts`, and the break is part of that rule. If this choice is wrong, the cost is low: one function to move.
- **Which skills set the limit.** It uses `character.skills`, the skills of the map run's character. Those are the same as `run.character.skills`, which `combat.ts` already uses for damage.
- **The change to `documentAtTheEdge` in `weapon-wear.test.mjs`.** It is in the *Change*, and the task changes the behaviour it was built on.
  - Before, it fought with "always strike with the stick" while the stick stood one blow below its limit. That first strike now breaks the stick, so the expected values of two cases were no longer true: every place loading at `limit - 1`, and turn 2 being a strike that a kick could replace.
  - Now the program is „Puste — Ręka główna → Uderz — Patyk; Zawsze → Kopnij”. The fight starts with the stick at `limit - 2`, so its one strike leaves `limit - 1`. The map run's character takes the result's gear, backpack and wear, as the game does.
  - The expected values of the load cases did not change. In the mark test, the `kick` rewrite became a precondition that turn 2 is a kick.
  - Cause: D-145 as rewritten ("The stick and the club lose one blow of wear with each strike they deal").
- **`gear-combat-wear.test.mjs:153`.** The action is now `{ kind: "strike", item: "stick" }`, and the `acts` strings are `"strike stick"`. The `decision:` line now quotes D-145 "The stick and the club lose one blow of wear with each strike they deal". The test gains a check that four strikes leave `wear {stick: 4, club: 0}`, and its name says "and wears". With this, `foundation_check.py` exits 0.
- **Extra case: taking a weapon off on the screen Postać** (`takeOffPiece`). The *Goal* names it ("taking a piece off leave the counts"), but it is not among the four cases listed first. It passed before the code, because the take-off never touches `wear`. It was not seen failing.

No invariant test was changed. `// invariant: save-version` stays on the two adapted load cases, and their assertions are unchanged.

## Reach beyond the handoff

- `src/browser/sim/saved-game.ts:665-683, 776-867`, read to see what the load checks for `wear` and `broke`.
- `src/browser/sim/gear.ts:160-196` (`takeOffPiece`), for the take-off case.
- `src/browser/sim/run.ts:408-450, 763-800` (`newMapRun`, and `finishMinute` taking the result).
- `src/browser/sim/data/items.ts:90-169` (the weapon rows, `WeaponId`).
- `src/browser/sim/skills.ts:133` (`bindingBlowsOf`).
- `src/browser/sim/data/gear.ts:41` (`WIELDING_SLOT`).
- `program.ts:377-393` (`equipped`).
- `tests/sim/pressure.test.mjs:40-99`, for how a fight with „Ucisk” is set up.
- `tests/sim/program-fixture.mjs`.
- `tests/quality/eslint-size-rules.mjs`, for the size thresholds: 200 lines a function, 800 a file. `resolveCombat` stays below 200.
- `.the-way/elements/decisions/template.md:270-290`, for the form of a `decision:` quotation.
- I ran test files beyond *Checks*, listed above, to find tests outside the *Change* that a break makes fail, as the *Goal* asks.

## Working copies

All three are gone:
- A worktree of the base at `.runs/executor-13/base`, with `.the-way` initialized at `6ed3cb36` and a junction to the worktree's `node_modules`. I removed the junction first with `rmdir`, then ran `git worktree remove --force` and `git worktree prune`.
- Three one-off scripts and the run logs in `.runs/executor-13/`. I removed the directory.
- The logs the report needs are now in `.runs/task-cycles/kamien-i-tluk/reports/executor-13-logs/`.

## Unread material

- I did not read `walkthrough.md` and `ui_check.md`, for the reason given under Walkthrough.
- I read `guidelines/testing.md` whole in three reads. Everything else the handoff names I read whole.

## Searches not found or unclear

- I could not tell which slice owns the `strikeWithStick` fixtures in `saved-game.test.mjs`, `combat-line.test.mjs` and `chronicle.test.mjs`. This handoff does not say, and the plan is not mine to open.
- I first expected the counts of the team's character to stay as the map run left them. That turned out to be no part of this slice: the map run takes the result's wear through Slice 12's `finishMinute`, and the end of a map run belongs to later slices.
