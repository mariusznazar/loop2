done with concerns

# Report — executor of slice 5, task `przedmioty-jako-egzemplarze`

Concerns (details below): (1) I changed `judging.ts` and `loop.ts` and `pieces-run.test.mjs`, which are outside the slice's *Change*, because the slice's own *Checks* fail without it; (2) the walk in the browser did not reach a club strike; (3) a club in a hand with no piece makes the game throw until slice 8 checks gear against pieces.

## Commits

- `a3fd3754` — `feat: :sparkles: a strike with a club deals the damage of the piece in the main hand, wears that piece and breaks it at its own blows, and the repair gives blows back to it and reads its wear in its refusal; „Mocne wiązanie” adds no blows at the strike (D-144, D-145, D-379, D-380, D-471, D-473)`. Range of the slice: `d371c8f8..a3fd3754` (one commit).

Files (added/removed lines, `git diff --stat d371c8f8 HEAD`): `src/browser/sim/combat.ts` 20, `judging.ts` +2, `loop.ts` +2, `program.ts` 63, `wear.ts` 88, `stryker.config.json` +1, `tests/sim/actions.test.mjs` 53, `combat.test.mjs` 17, `piece-wear.test.mjs` +356 (new), `pieces-run.test.mjs` 18, `weapon-wear-runs.test.mjs` 20, `weapon-wear.test.mjs` 64. Total 606 insertions, 98 deletions.

## What the code does now

- A strike with a weapon kept piece by piece deals `piece.numbers.damage` of the piece in the slot it strikes from (after the refill of an empty hand), plus the bought ranks; wears that piece by one blow; the piece breaks when its wear reaches its own `numbers.blows`, leaving `gear[slot]` and `gearPieces[slot]` (and the game). The stick, counted, wears and breaks through the character's count at the blows of its row, as before.
- The character's count for the club is not read or written by the strike, the break or the repair (it stays in the state, unused, until slice 8).
- „Napraw — {rzecz}” reads the wear of the piece in the main hand in its refusal (`za małe zużycie: {n} z 10 ciosów`) and gives the blows back to that piece alone, its numbers untouched; a counted target (the test's laid „młotek”) still uses the count.
- „Mocne wiązanie” adds nothing at the strike: `blowLimit` is no longer read by the strike at all.

## Names I chose (the slice left them open)

- `wear.ts`: `struck(character, weapon, slot)` (same signature; now dispatches to a private `struckPiece(character, slot)`), new exports `blowsLostIn(character: Pick<RunCharacter,"gearPieces"|"wear">, slot, item): number` and `repairedPiece(piece: Piece): Piece`. `lostBlows`, `repairedWear`, `sameWear`, `newWear`, `isWeapon`, `weaponItems` and `blowLimit(skills, weapon)` keep their names and arguments (browser-view and `saved-game.ts` call `blowLimit` and `lostBlows`; `npm run typecheck` passes). `blowLimit` still adds the binding blows: it is now the limit of the *character's count* only, which the saved-game load still checks for the club's unused count and the view still shows; its doc says so. Slices 8 and 10 remove or change those callers.
- `program.ts`: `combatDamage(action, piece: Piece | null)` — new second argument (the piece of the slot the strike strikes from), required; its only caller is `combat.ts`. `repaired(character, item)` now takes `Pick<RunCharacter,"gear"|"gearPieces"|"backpack"|"wear">` and returns `Pick<RunCharacter,"backpack"|"gearPieces"|"wear"> | null` (`run.ts` spreads the result, so no change was needed there). `repairRefusal` takes the same wider `Pick`.
- `combat.ts`: `afterBlow` no longer clears the piece itself; `struck` does (the clear moved into `wear.ts`).

## Checks (command, exit code)

Written first and failing on the base source (`git stash push -- src/`, then `npm test -- tests/sim/piece-wear.test.mjs`): exit 1, seven of its eight cases failing by assertion (two clubs' damage and blows, the strike wearing the piece, a worn piece refilled, a club taken off and put on, the refusal naming the piece's wear, the repair, the rank of „Mocne wiązanie”); the eighth, the stick through the count, passes on the base too, as it must (the stick behaviour is unchanged). The stash was popped.

After the change, at the committed head:

- `npm test -- tests/sim/piece-wear.test.mjs` — 0
- `npm test -- tests/sim/weapon-wear.test.mjs` — 0
- `npm test -- tests/sim/weapon-wear-runs.test.mjs` — 0
- `npm test -- tests/sim/gear-combat-wear.test.mjs` — 0 (no change of the file was needed; it holds the stick only)
- `npm test -- tests/sim/combat.test.mjs` — 0
- `npm test -- tests/sim/actions.test.mjs` — 0
- `npm test -- tests/sim/skills.test.mjs` — 0
- `npm run typecheck` — 0
- `python -B .the-way/elements/common/foundation_check.py` — prints `0 errors` (it printed 8 errors in my first version of `piece-wear.test.mjs`: the `decision:` quotations must be binding sentences that begin a sentence; I replaced the quotations that came from *Verification* with binding sentences, and it passes).

Further focused checks I ran, all 0: `npm test -- tests/sim/pieces-run.test.mjs` (after fixing it, below), and, as regression checks of files that name a club or a strike (each exit 0 on the final code): `tests/sim/{campfire,craft-and-tend,data,discovery,encounters,fox,gear-combat,gear-condition,gear-state,gear-transfer,gear-wear,held-items,pieces,pressure,repertoire,rule-signs,run-record,saved-game-pieces,saved-game,team,loop,judging}.test.mjs`, `tests/balance/{agreement,gear,engine,loop,campaign,trace}.test.mjs`, `tests/view/{gear-lines,character-gear,repair-pick,combat-line}.test.mjs`; `tests/quality/{test_mutation_test_selection,test_node_test_selection,test_function_and_file_size,test_source_tool_scope,test_quality_invariants}.py` (the last one failed once at the lint of my new test file for two unused constants, `EQUIP_CLUB` and `EQUIP_STICK`; I removed them and it passes, exit 0). `piece-wear.test.mjs` is listed in `stryker.config.json` (`tap.testFiles`), as the rule of slice 2 asks.

Tests that passed on the base and failed after my code, all in the slice's Change except the last (each is a test of behaviour the task expressly changes: the wear and the break of a club are the piece's now): `combat.test.mjs` (two cases: the club's piece comes out of the fight worn by the blows it dealt), `weapon-wear.test.mjs` (three cases: the club's wear and break are read from the piece, the character's count stays), `actions.test.mjs` (eight cases: the refusal and the repair read and change the piece's wear), `weapon-wear-runs.test.mjs` (one case: the judging of a club needs the piece in the team character's gear, see "Reach"), and `pieces-run.test.mjs` (slice 4's file, two cases: the piece taken into the hand comes out worn, and the break is at the piece's blows; not in the slice's Change, see "Reach"). I changed those expectations and named the cause in each test's comment (the requirement is D-145/D-471); no assertion was weakened or removed; the club's count is now asserted unchanged in several of them.

## Own-work check

- Requirement of my slice most likely not met: "a piece keeps its wear when it goes to the backpack and comes back" and "the stick, counted, wears and breaks as today". Check: `piece-wear.test.mjs` "a club taken off and put on again keeps its wear …" runs `putOn` (the move of „Załóż” and of the refill) over a club worn by 6 and then strikes twice (wear 8, the stick still in the backpack), and with a whole club first in the backpack the worn one waits as the last piece; "the stick wears and breaks through the character's count …" strikes with a stick holding three ranks of „Mocne wiązanie” and sees it break at its own 8 blows with the count at 0. Both pass.
- The requirement "„Mocne wiązanie” no longer adds blows at the strike": "a rank of „Mocne wiązanie” gives the club blows at its making, and a rank the striker buys after it changes no club made" draws a piece with no rank and one with one rank from the same generator state (5 blows more, literal from D-379), then strikes with both from a character with no rank and from one with three ranks: the plain piece breaks at its blows for both, the bound one outlives it by 5 for both.
- Mutation in the head: wrong boundary `worn < blows` (killed by the piece of 2 blows breaking at the second strike and the piece worn to blows − 1 breaking at the first), `Math.max(0, …)` of the repair (killed by 10 → 0 and 19 → 9), the refusal reading the count instead of the piece (killed by hand wear 3 against count 15 and a club of 12 in the backpack), a repair that repairs the club of the backpack too (killed by the backpack club staying at 15), a strike that reads the other club's damage (killed by 14 against 9). Not caught by a test, deliberately: the `throw` branches of `blowsLostIn`, `struckPiece` and `combatDamage` (faults of the caller for a club in the hand with no piece of it).

## Walk through the running product (walkthrough.md)

The change alters what a user sees (the damage and the break of a club in a fight, the number in the repair's refusal). In the running game a club reaches a character's hand only by making it in a map run or by a composed state, because the trip and the screen Postać still move counts only (slices 6–8) and the screen's words for a club are slice 10's.

| Case | By what | Verdict |
|---|---|---|
| A saved game with a club piece (14 damage, 3 blows) in a character's main hand loads in the running game and a map run of Las with it runs to its end without an error of the game | `npm run local`, account made through the login card, the document composed from the built simulation (`loadSavedGame` said ok), sent by `PUT /api/saved-game`, then Mapy → Las → Wejdź, 16×; Playwright CLI | passed: the screen stood, the rule „Zawsze → Uderz — Tłuk” was listed, the run ended at 84 min („Mag zamarzł”); the console held only the two ordinary entries (401 of the account request before sign-in, 404 of the favicon), no line beginning `uncaught` |
| A strike with that club in a fight with the wolf deals 14 and the piece breaks at its third strike; the chronicle shows it | the same game | unchecked: the program I composed did nothing but wait in the cold and the character froze at minute 84, before the wolf's first possible attack (the cooldown of Las is 180 min); the combat itself is covered by the unit tests, in process |
| „Napraw — Tłuk” on a worn piece in the browser | the same game | unchecked: needs a character that bought „Naprawa”, a rope and a worn piece in the hand, not reachable by playing at this slice; the game-level test in `actions.test.mjs` goes through `send`, `advanceMinutes` and the program |
| Side observation | — | the gear line of the screen Postać would show a club's blows left from the count (0 lost), which is wrong for a piece; not looked at in the browser, it is slice 10's by the plan |

What I did not check: a fight in the browser, the repair in the browser, the screen Postać with a club piece, and the earning loop with a club in the gear. Tool missing for the fight case: none; the missing piece was a program that keeps the character warm for 180 minutes, which I did not build.

## Reach beyond the handoff

- `src/browser/sim/judging.ts` and `src/browser/sim/loop.ts` (+2 lines each): both started a map run with the character's gear and no pieces (`newMapRun(…, character.wear)`), so a club in the gear of a judged character or of a looped one made the strike throw (`combat: no piece of club to strike with`), and `weapon-wear-runs.test.mjs`, which is in this slice's *Checks*, failed on it. I now pass `[]` and `character.gearPieces` as `send` already does (`game.ts`). The handoff names these two files under slice 6 ("start a run without the gear's pieces"); slice 6 should find that part done, and the trip's club pieces (the backpack's) are still not carried.
- `tests/sim/pieces-run.test.mjs` (slice 4's file; two expectations changed, see above): not in the slice's *Change*, but my change makes them fail.
- `decisions.md` D-473 (whole entry, lines 13264–13277) and D-474 (whole entry) for the quotations and the order of the pieces: not named by the handoff.
- `.the-way/task-cycle/change/walkthrough.md`, `.claude/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-play/compose-state.mjs` (the walk), `.the-way/elements/common/foundation_check.py` (lines 190–215 and 960–1000, to see what a `decision:` quotation must be), `tests/sim/program-fixture.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/sim/pieces-run.test.mjs`, `stryker.config.json`, `src/browser/sim/run.ts` (lines 380–460) and `src/browser/sim/judging.ts`, `loop.ts`, `game.ts` (call sites of `newMapRun`).

## Choices and the ways I rejected

- Kept `blowLimit(skills, weapon)` with the binding blows (a count's limit) instead of dropping the binding there: dropping it would make `saved-game.ts` (not in my Change) refuse the club's unused count at the old limit and break its tests; cost if wrong: the helper's doc says "the limit of the character's count", and slice 8/10 delete its two callers.
- `combatDamage` takes the piece as a required second argument instead of reading the character (the function only reads the action elsewhere); cost if wrong: one caller to change.
- A club in a hand with no piece throws (`wear: mainHand holds no piece of club`, `combat: no piece of club to strike with`) in the refusal check, the strike and the repair, as `putOn` already does for the backpack. The rejected way was to treat a missing piece as a piece of the kind with the kind's numbers, which would hide a broken state. Consequence until slice 8: the load of a crafted saved game that holds a club in the gear and no piece in the slot (the review of slice 2 asked slice 8 to refuse it as shape) can throw out of a map run, not out of the load.

## Searches not found or unclear

none — except that the plan's check "the stick wears through the character's count as before" cannot fail on the base (it does not change); it is there as a guard, and I wrote it as one.

## Unread material

- `foundations/part_map.md:34-65` (the part map of simulation), the plan's *Foundation entries* rows and the task's passages beyond `task.md` lines 30–35 and 121–145 as the handoff copied them: I read the handoff's copy only, not the files; the `.runs/task-cycles/.../task.md` and `plan.md` themselves were not opened (the handoff says not to).
- `guidelines/testing.md`, `guidelines/coding-simulation-module.md` and `guidelines/coding.md`: read whole.
- `src/browser/sim/skills.ts:100-141` read; `program.ts` read in the ranges 1–60, 360–430, 520–690, not whole.

## Working copies

- `.runs/executor-5/` (logs of the checks, the script `compose-club.mjs` of the walk) and `.playwright-cli/` (the composed state, the sent file): both removed before I returned. No worktree or clone was made. The local game I started was ended with `npm run local:stop` ("Local starts stopped: 1"); its database stays under `.runs/local-start/`, which the game itself cleans at the next start.

## Problems observed

- A first run of the foundation check on my new test failed with 8 errors, the cause verified: quotations taken from a *Verification* paragraph are no binding sentences. Fixed as above.
- The first lint run (`test_quality_invariants`) failed at two unused constants of my new test; fixed, both runs reported above.
