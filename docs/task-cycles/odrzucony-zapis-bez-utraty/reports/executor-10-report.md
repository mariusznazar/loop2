Status: done with concerns

# Report — executor of Slice 10 (make-change): the simulation tolerates a state above its limits — the test and the chest, the backpack and the trip

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`,
slice base `b76dcd0bae4af5bb5781454171009d40b384a5dc`.

## Files changed and commits

One commit: `34090e7c` fix: :bug: let the chest and the backpack above their limits read as full, with no free room
below zero, and test that a game state above every limit of the data is borne through the steps of play.

| File | Added | Removed |
|---|---|---|
| `tests/sim/over-limit.test.mjs` (new) | 562 | 0 |
| `src/browser/sim/character.ts` | 13 | 0 |
| `src/browser/sim/trip.ts` | 9 | 1 |
| `src/browser/sim/gear.ts` | 2 | 2 |
| `src/browser/sim/gathering.ts` | 2 | 2 |
| `src/browser/sim/loot.ts` | 3 | 3 |
| `stryker.config.json` | 1 | 0 |

What the code does now:

- `src/browser/sim/trip.ts`: new exported `chestRoom(chest)` = `Math.max(0, BALANCE.chestCapacity - pieceCount(chest.pieces))`;
  `tripLoot` reads the chest's room through it (the expression the plan names no longer gives a negative number).
- `src/browser/sim/character.ts`: new exported `backpackRoom(character)` = `Math.max(0, backpackCap - backpackCount)`.
- `src/browser/sim/gear.ts`, `teamAtRunEnd`: `room` from `chestRoom(team.chest)`. `chestFull` stays as it was (it compares
  `pieceCount + 1 > capacity`, which bears a chest above capacity — the plan's "a place that already compares … stays").
- `src/browser/sim/gathering.ts`: the amount of a gathering reads `backpackRoom`; the `>=` guard before it stays as it was.
- `src/browser/sim/loot.ts`: `room` from `backpackRoom`, and the `Math.max(room, 0)` inside the loop goes, as the room
  can no longer go below zero.
- `stryker.config.json`: `tests/sim/over-limit.test.mjs` added in its sorted place (after `otulina.test.mjs`).

## The test, `tests/sim/over-limit.test.mjs`

Every case carries `// invariant: over-limit-game-state`. A base document is written by the game's own functions: Ala
in a manual map run of Las (program with a gathering rule, an explore rule and a strike rule; takes sticks and berries),
Ola in an earning loop of Las (same rules, takes nothing, so what the end of its map runs gives the chest is not hidden by
the next map run's take), both with a stick in the hand. Each case raises one limit far above it in a copy of that
document, asserts it loads as it stands (`deepEqual` with the document's game), then plays these steps, asserting after
each that no number of the state, of the step's events and of what the simulation reckons from the state is `NaN`,
infinite or below zero (`resurrectionAt`, `chestRoom`, `skillProgress` of every skill of every character, and per map run
`backpackRoom` and `tripLoot`), the only numbers exempt from "0 or above" being the hex coordinates `q`/`r`; and that a
chest at or above its capacity holds no more pieces after the step, and a backpack at or above its height none more while
its map run goes on:

1. the catch-up of the earning loop after the save (30 loop minutes);
2. the manual map run going on 30 game minutes (gatherings);
3. a fight with the wolf, beaten, through the game minute (so the loot is taken) — precondition asserted;
4. the earning loop going on 30 minutes;
5. Ola's stick taken off during the earning loop (so the end of its map run gives the stick to the chest through
   `teamAtRunEnd`) — precondition asserted;
6. the completion of the manual map run (streak set to 479, one minute) and its settlement — precondition asserted;
7. the completion of the earning loop's map run (deposit, gear merge, next map run) — precondition asserted;
8. the end of the manual map run;
9. a stick put on and taken off (`putOnPiece`, `takeOffPiece`);
10. a rank bought (`quickMeal`, then `counter`);
11. a death settled (sent again, starving at 0.5 health, `settleDeath`) — precondition asserted;
12. the stop of the earning loop.

Every case first plays the unchanged document through the same steps as a precondition. Cases: the chest (1000 berries
and 61 shields kept piece by piece), the backpacks (1000 berries and 50 shields in the manual run, 1000 berries in the
loop's run), uses of the resurrection (5 spent; also `usesLeft === 0` and `resurrectionHasUse === false` right after the
load), ranks (three of „Kontra”, which has two prices; four of „Mocniejszy cios” (`strongerStrike`) with no practice; „Kontra” below its
tier), blows (1000 lost by every stick), nature energy (150), an Otulina (1000 minutes), and every limit at once.

Decision lines: the chest, the backpack and the combined case quote D-386 "The simulation keeps the limits of the balance
data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted." (the
`assertKeptFull` check is what a code against it fails); the resurrection case quotes D-386 "Uses spent above the number of
uses in the balance data, in the team or in the settlement of a death, leave none to spend and make no refusal of the load"
(its `usesLeft === 0` assertion).

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `npm test -- tests/sim/over-limit.test.mjs`, written first, with `chestRoom` and `backpackRoom` present but unclamped (the old expressions moved into them) | 1 | chest: "loaded.reckoned.chestRoom is -1005"; backpacks: "loaded.reckoned.runs.0.backpackRoom is -1037"; resurrection: `-2 !== 0`; ranks: "skills.0.oneHandedCombat.points is -4"; combined: "resurrection.usesLeft is -2"; blows, nature energy and Otulina passed |
| same, after the clamps (and after the fight was moved into the game minute, the stick step and the `BRINGING` program added) | 1 | chest and backpacks pass; resurrection, ranks and combined fail, as the Goal announces for Slice 11; blows, nature energy, Otulina pass (see concerns) |
| same, final, after `prettier --write` | 1 | 5 pass, 3 fail: the same three Slice 11 cases |
| exploratory: same, with `resurrectionAt`'s `usesLeft` and `skillProgress`'s `points` clamped at 0 in `game.ts`/`skills.ts` for a moment (reverted with `git checkout` before the commit) | 0 | all 8 pass — the combined case fails only for Slice 11's two numbers |
| break B1: `teamAtRunEnd` `room > 0` → `room >= 0` (restored) | 1 | chest case fails: "the completion of the earning loop's map run: the chest of 1067 pieces took more" |
| break B2: `tripLoot` without `chestRoom` (restored) | 1 | chest case fails: "the completion of the manual map run: the chest of 1067 pieces took more" |
| break B3: `lootBeaten` with the unclamped room (restored) | 1 | backpack case fails: "a fight with the wolf, beaten.state.run.character.backpack.wolfHide is -1037" |
| break B4: gathering's `>=` guard removed (restored) | 1 (Slice 11 cases only) | chest and backpack cases pass: the amount is still bounded by `backpackRoom`, so the gathering is guarded twice; not a gap |
| `npm test -- tests/sim/trip.test.mjs` | 0 | |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 4 errors, all quotes of D-399 (`tests/account-storage.test.mjs:1569`, `:1686`, `:1774`, `tests/http.test.mjs:4619`, Slices 14 and 15), plus the listed `previous-save-slot` line; the missing citation of `over-limit-game-state` is gone, and no error is this slice's |
| tests of the code I touched: `npm test -- tests/sim/<f>` for `gather`, `loot`, `gear-acts`, `gear-transfer`, `pieces-transfer`, `hatchet-gathering`, `completion`, `traits`, `loop`, `gear-state`, `catalog-loot-weapons` | 0 each | |
| `npx prettier --check` on the seven files | 0 (after `--write` of the test file) | |
| `npx eslint` on the six code files | 0 | |

Each `npm test -- <file>` took a few seconds; the foundation check about 3 seconds. The full gate (`npm test` without a
file) was not run: the handoff holds it back for the cycle. No other check was left unrun.

Failing tests against the base: the three failing cases are in a new file, so they have no result on the base; my slice's
Goal announces that it leaves the cases of the resurrection and the ranks failing and names Slice 11, and the combined case
fails only for those two numbers (exploratory run above). No test that passes on the base fails after my change.

## Own-work check

- Requirement most likely unmet: "no negative number computed from the numbers above their limits" at every place of my
  *Change* where the chest's or the backpack's room is reckoned. Check: a search over every file git tracks for
  `chestCapacity\s*-|backpackCap\([^)]*\)\s*-|-\s*backpackCount\(|-\s*pieceCount\(` (exit 0): the only hits are the two
  clamped helpers and `balance/loop.mjs:192`, `:214` (differences of chest counts before and after a step, not a room).
  And the breaks B1–B3 above: each place I hardened, reverted, makes the test fail at that place.
- Second: that the steps really reach the code (a fight that loots, a changed slot at a loop's end, both completions, a
  death). Check: preconditions in the steps (`creatureDefeated`, the stick off, `completion`, `completed` grown, `death`),
  which hold for the base document and for every changed one.

## Walk

The change alters no behaviour a player sees in the running game in normal play: the free room only stops going below zero
where the chest or a backpack already stands above its limit, which normal play never makes; the handoff sends no walk.

## Reaches beyond the dispatch

- `src/browser/AGENTS.md` (the instruction files say to read it when working in `src/browser/`).
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md` read whole, not only lines 31–32 and 82 (opened whole by mistake;
  nothing beyond those passages shaped the work).
- `tests/sim/saved-game-admitted.test.mjs` whole, as the model of a document changed above a limit (Slice 5's cases).
- `.runs/.../reports/executor-5-report.md` lines 90–189 (the list of refusals gone), as the handoff directs for the table of
  limits.
- Code read in passages to drive the steps: `src/browser/sim/game.ts` (`usesAt`, `resurrectionAt`, `send`, `teamAfterDeath`,
  `settleDeath`, `settleCompletion`, `withSaveTime`, `passRealTime`, `advanceMinutes`, `newGame`, `createCharacter`),
  `src/browser/sim/loop.ts` (`startLoop`, `stopLoop`, `passLoops`, `catchUp`, the completion of a loop's map run),
  `src/browser/sim/skills.ts` (`skillProgress`, `buyBranch`), `src/browser/sim/wear.ts` (`struck`),
  `src/browser/sim/body.ts` (nature energy), `src/browser/sim/run.ts:800-860` (the fight in a minute and `lootBeaten`),
  `src/browser/sim/types.ts` (number fields), `src/browser/sim/data/{balance,gear,maps,items,creatures}.ts` in passages,
  `tests/sim/trip.test.mjs` and `tests/sim/weapon-wear.test.mjs` heads; invariant `nature-energy-range`. Reason: to make the
  steps of play real and their preconditions true.

## Working copies

`.runs/executor-10/` held the outputs of the test runs,
the foundation check output, backups of the four files for the temporary breaks and a copy of the test before Prettier. It
was removed before returning. The temporary breaks and the exploratory clamps in `game.ts`/`skills.ts` were reverted before
the commit (`git diff b76dcd0b HEAD` shows only the seven files above).

## Other places that state what changed

Searched: the computation of a free room (pattern above); "free room", "free chest room", "wolne miejsc" over every file git
tracks; `over-limit` over every file git tracks.

- Changed (in my *Change*): `src/browser/sim/trip.ts` (`tripLoot`), `src/browser/sim/gear.ts` (`teamAtRunEnd`),
  `src/browser/sim/gathering.ts`, `src/browser/sim/loot.ts` — every place that reckoned a room from the chest or the
  backpack now reads one of the two helpers. Repeated code merged: the expression `backpackCap(character) -
  backpackCount(character.backpack)` stood in `gathering.ts` and `loot.ts` (the loot's copy had drifted: it clamped
  `Math.max(room, 0)` at each use, the gathering's relied on its guard); both now read `backpackRoom`. The chest's
  `BALANCE.chestCapacity - pieceCount(...)` stood in `trip.ts` and `gear.ts`; both now read `chestRoom`.
- Named only, outside my *Change* (the view reads the counts against the limits without a room, so none computes a negative
  number, but each shows a chest or backpack above its limit as it stands — for the slice that hardens the view, if any):
  `src/browser/view/chest-lines.ts:67` (ratio `pieceCount / chestCapacity`, above 1 for a chest above capacity),
  `src/browser/view/headquarters.tsx:331` ("1065 / 60"), `src/browser/view/away-report.ts:182` (`>=`, bears it),
  `src/browser/view/backpack-badges.ts:8` and `src/browser/view/run-screen.tsx:152-167` ("Plecak 1050/15"),
  `src/browser/view/end-window.tsx:90`, `src/browser/view/run-header.tsx:171`, `src/browser/view/send-card.tsx:198` (the
  height, not a room).
- Named only, outside my *Change*: D-386 *Verification* in `foundations/decisions.md` (heading `### D-386`) holds, for "a
  game state above a limit of the balance data", the pair "complies: … a chest holding more pieces than its capacity taking
  no piece more at a completion" and "violates: … a negative count of free places computed from a chest above its
  capacity", with "an agent compares a change with the part no invariant and no test holds". Those two examples are now
  held by `tests/sim/over-limit.test.mjs` (chest case); the foundation report says the return step removes the part a test
  holds.
- Named only: `src/browser/sim/understanding.ts:469` and `src/browser/sim/program.ts:622` compare the backpack with its
  height by `>=` / `<`, which bear a backpack above it; left as they are.

## Unread material

- `.runs/.../reports/executor-5-fix-report.md`, `-fix2-report.md`, `-fix3-report.md`, `-fix4-report.md`: not read whole;
  searched for "restor|kept|keeps|drop|refus" and read the hits. `executor-5-report.md`: read lines 90–189 only.
- `foundations/decisions.md:9973-9991` D-189 and `:7092-7120` D-64 were read whole at their current headings (`### D-189`
  at 10052, `### D-64` at 7167); the invariants at their current headings. Everything else the section's *Read* names was
  read whole.

## Searches not found or unclear

- Unclear: the plan says the cases of the blows and of nature energy are left failing for Slice 11. With the steps of this
  test they pass today: a stick that lost 1000 blows breaks at its first strike (`struck`, `lost < blowLimit` false) and the
  count goes to 0; nature energy of 150 is cut to the cap of 100 at the first well-fed minute (`regainedNatureEnergy`'s
  `Math.min`) and no step reckons a negative number from it. The sim-level numbers that do go negative are only
  `resurrectionAt().usesLeft` and `skillProgress().points`. A negative "blows left" exists only in the view
  (`src/browser/view/gear-lines.ts:22`, `wearWords`: `limit - wear[item]`) and the uses left of a settlement only in the view
  (`src/browser/view/end-window-lines.ts:118`), outside this test's reach.
- Unclear: the Otulina above the data has no failing case and no slice named for it in the Goal; it passes today.

## Choices made

- Two exported helpers, `chestRoom` and `backpackRoom`, each next to the function whose count it reads, and the test reads
  them among what the simulation reckons. Rejected: `Math.max(0, …)` written at each place — the same computation four
  times, as the drift of the loot's copy showed. Cost if wrong: two small functions to inline.
- `chestFull` (gear.ts) and the gathering's `>=` guard left as they are, as the section says for places that bear the state.
  Rejected: rewriting `chestFull` as `chestRoom(...) === 0` — same meaning, a change the section does not ask for.
- The test walks the whole state and events for "finite, 0 or above", exempting only `q`/`r`; the unchanged document plays
  through the same walk as a precondition in every case, so a legitimately signed number would show there first. Rejected:
  listing the numbers to check by hand — a new number bounded by the data would slip past. Cost: the run doubles (about
  50 ms a case).
- States the steps need are set between steps (streak 479, an attack of the wolf, a starving body), not loaded. Rejected:
  seeds that happen to give a fight, a completion and a death — brittle at every change of the data.
- Ola's loop uses a second program that takes nothing (`BRINGING`), so a growth of a full chest at the end of a loop's map
  run is not hidden by the next map run's take (B1 was missed before this).
- A combined case with every limit at once, beside the per-limit cases, as the Goal's "a saved document whose every counter
  … stands above its limit" reads.
- No mutation run: the simulation's mutation tool is the reviewer's (testing guidelines, "Mutation testing").
