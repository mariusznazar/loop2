PASS 2a125608a3ae9196ba6282d5697678b3949c6b55

# Review of the fix of the Minor findings of the review of the whole change — task `przedmioty-jako-egzemplarze`

- **Range:** `b0f82275015843eceb2f9c008f4af13c33249f41..2a125608a3ae9196ba6282d5697678b3949c6b55`, five commits (`56c35703`, `d79f554f`, `17c7a61c`, `887fe187`, `2a125608`), 16 files, +121 −130.
- **Head check:** `git rev-parse HEAD` gave `2a125608a3ae9196ba6282d5697678b3949c6b55`. The reviewed worktree is clean. `.the-way` stays at `45802dc2`.
- **What bounds the review:** the findings file `reports/fix-whole-findings.md` (findings 1–6, all Minor), as `.the-way/task-cycle/review/fix.md` gives. Finding 7 (the glossary) belongs to the return step and is not judged here.
- **New findings in the fix diff:** 0 Critical, 0 Important, 2 Minor (both within the task). None blocks.

## The findings, one by one

1. **The limit of a counted weapon read three ways — fixed.**
   - `blowLimit(weapon: CountedWeaponId)` (`src/browser/sim/wear.ts:111-113`) is now the data's blows alone.
   - All three readers use it: `struck` (`src/browser/sim/wear.ts:133`), the load's `wear` (`src/browser/sim/saved-game.ts:795`) and `wearWords` (`src/browser/view/gear-lines.ts:18-22`).
   - `wearWords` now takes a `CountedWeaponId`, so it can no longer receive a kind kept piece by piece. `mainHandWords` owns the three cases: a counted weapon, an item that is no weapon, and a piece.
   - A search for `blowLimit` finds no other reader; the balance instrument has none.
   - The rule agrees with D-145 sentence 2 („which breaks at the limit of blows the data of the item give”) and with D-473 (binding acts at the making).
   - The fixer's probe `reports/fix-whole-agree-probe.mjs` lays a counted weapon with the mark of binding on the data and finds one limit in `blowLimit`, `wearWords` and `struck`. It does not call the load, but the load reads the same function.
   - Removing the `skills` parameter from `blowLimit`, `wearWords`, `mainHandWords`, `gearLine` and the load's `wear` is right: after the fix none of them reads it, so keeping it would be dead code. Every caller was updated; `npm run typecheck` gives exit 0. `world-area.tsx` still passes the run character, which has `skills`; an extra field in a variable is no type error. The cost is a wider diff (six source files) — an acceptable one.
   - What players see does not change: the stick has no mark of binding, so its words read as before. `tests/view/gear-lines.test.mjs` and `tests/view/world-area.test.mjs` pass.
2. **A holder with counts alone — contested as directed; I withdraw the finding.**
   - The orchestrator's direction is to narrow the sentence of the plan's slice 2 *Goal* to „keeps working where the code reads counts”. That is the right answer:
     - `RunCharacter` types both lists of pieces as required (`src/browser/sim/types.ts`);
     - every run character comes from `newMapRun`, which gives them;
     - the load refuses a document without the keys;
     - no place reads a count of a counted kind through a list of pieces. The two places that throw (`src/browser/sim/combat.ts:260`, `src/browser/sim/pieces.ts:237`) copy or spread the list, which the type requires to exist.
   - A tolerant copy would hide a broken run character that the type and the load forbid. The plan's sentence was what overreached, not the code.
   - No code changed, which is correct. Whether the plan's text itself was narrowed is the orchestrator's record; the fixer's report states the reading.
3. **The empty optional branch of the current-version document — fixed.**
   - `tests/sim/saved-game.test.mjs:1472-1489`: `LAST_COMBAT_14.result` now holds a club in its main hand, with its piece (12, 20, 3 borne).
   - The edge case „a combat result with an empty gear and no refill” empties `gearPieces` too.
   - The comment says plainly that the result's turns strike with the stick, so the document holds a combat result no turn leads to. The load does not read the gear of a result against its turns, so it admits this; admitting more than the game makes does not break D-386 („the load admits every game state the game's own functions make”). It is an honest trade-off of the fill. It would only matter if the load later compared turns with gear.
4. **The precondition of the reader test — fixed.** `tests/sim/previous-programs.test.mjs:859-862`: `assert.ok(SAVED_GAME_VERSION > 12, …)`, which matches its message and survives the next rise of the version.
5. **Hand-built fixtures with a count of the club — fixed.**
   - `tests/sim/actions.test.mjs` (the fixture at line 550 and the assertions at 873, 916, 996, 1007, 1030) now hold `{ stick: … }` alone.
   - The same shape was also taken out of `tests/sim/piece-wear.test.mjs:82`, `tests/view/gear-lines.test.mjs` and `tests/view/hand-piece-words.test.mjs`.
   - Left on purpose, and rightly: the counts of a backpack (clubs are counted there); the documents of versions up to 13; and the stale counts in `tests/sim/piece-wear.test.mjs`, which prove the club's count is not read.
6. **Expected clubs taken from `drawPiece` — fixed.**
   - `tests/sim/pieces-run.test.mjs:162-199` expects literal pieces for seed 3 — (13, 22), (15, 26), (13, 27), (15, 36) — and the generator state 135982809 after the draw. The case at `:286-287` expects `clubPiece(12, 21)`. Neither takes its value from `drawPiece` any more.
   - The literals were recorded once from the product (`reports/fix-whole-measure-clubs.mjs`), so their absolute values come from today's run. Their relations, though, can be checked against the decisions:
     - the same draw at level 3 is higher by two bonuses than at level 1: damage +2 with bonus 1, blows +4 with bonus 2 (D-472);
     - one rank of binding adds 5 blows, two ranks add 10 (D-473);
     - every value lies inside the interval the case checks on its own.
   - So a fault of the draw that stays inside the interval now shows up. No new finding.

## New findings in the fix diff

### Critical

none

### Important

none

### Minor

Both lie within the task.

8. **A test claims to catch what it cannot.** `tests/sim/weapon-wear.test.mjs:184-200`. The comment above the case says „Catches a bonus of „Mocne wiązanie” added to the limit of a weapon counted in pieces”. But the case uses the stick, which carries no mark of binding. If `bindingBlowsOf` were added back to `blowLimit`, the stick would still get 0 more blows and the case would stay green.
   - What the case does hold: the stick's limit is the data's blows, and a stick one blow from that limit breaks at the next strike whatever ranks the striker bought (D-145).
   - The rule finding 1 brought — no binding in the limit of a counted weapon that carries the mark — is held only by the fixer's probe. No permanent test holds it, because no such weapon exists in the data. The fixer says so.
   - What it costs: a reader trusts the comment for a protection it does not give. The fix is one line: the comment names what the case does hold.
9. **One sentence of the styleguide repeats its limit clumsily.** In `guidelines/styleguide-browser-view.md:1723-1724` the clause about the counted weapon now reads „czytane z liczb przejścia, czyli z ciosów, które postać w tym przejściu straciła tym rodzajem broni, i z ciosów broni z danych”.
   - It is correct, and it agrees with `wearWords` and with the other edited sentence (`:1259-1262`, „{limit} to ciosy broni z danych … rangi „Mocne wiązanie” niczego do tego nie dokładają”).
   - But it no longer says that the ranks add nothing, as the Postać sentence does. A reader of the body-row rule alone cannot tell whether the ranks still count.
   - Both sentences were edited by hand, not through the project skill `the-way-maintain-styleguide`. Their content is true to the code, and the rule's *Good* and *Bad* lines are untouched, so the edit holds. The orchestrator may still want the skill's pass, as the fixer offers.

## Judgment of the two hand edits of the styleguide

- **`:1259-1262` (the screen Postać):** true to `wearWords`. The limit is the data's blows, {n} is the limit less the blows the character lost, and the ranks add nothing.
- **`:1723-1724` (the body row):** true to the code, but see Minor 9.
- Neither edit changes a role, a token, a *Decision* list or a good or bad example, and both agree with D-145 and D-473. Also edited: `guidelines/coding-saved-game.md:124-126`, the load's limit. It is true to `wear` in `src/browser/sim/saved-game.ts` and cites D-473 in place of D-379. I accept both.

## Trust boundary (`src/browser/sim/saved-game.ts`)

I ran my probe of crafted documents again on the head.

- **The base document:** made by the game's own functions — two characters with clubs put on by place and by kind, one in an earning loop, one in a manual run that took a club, one club left in the chest, two sticks in the chest.
- **What it changed:** every place under `chestPieces`, `backpackPieces`, `gearPieces`, `pieceRandom` and now `wear` (87 places), each set to 16 hostile values (among them 7, 8 and 9, the stick's limit and the values beside it); plus `__proto__`, `constructor`, a foreign key and `club` added to every object there.
- **Result:** 1480 loads, none threw, 125 admitted. Every admitted document is a legal state:
  - a count of the stick of 7 is admitted, and 8 or more is refused, so the data's limit holds at the load;
  - pieces are admitted only with numbers in range and wear below their blows;
  - the rest are values equal to the base, or `null` in an empty slot.
- No finding. The probe was a working copy, removed with the worktree; it is not kept in `reports/` since it shows nothing wrong.

## Inspection of the fix diff for what it broke

- **The view:** `mainHandWords` gives `pieceWords` to any item kept piece by piece, weapon or not. That is the same behaviour as before the fix, and a later task's tool that is kept piece by piece is outside this task.
- **No test-made code:** no product code is shaped by a test's input.
- **The balance instrument:** does not call `blowLimit`.
- **The removed test:** `tests/sim/weapon-wear.test.mjs` had held the club's limit growing with binding. The club no longer has a count limit, and its binding stays held at the making by `tests/sim/pieces-run.test.mjs` and `tests/sim/skills.test.mjs`. The removal follows a changed requirement (finding 1, D-473), as the rule „Changing an existing test” of `guidelines/testing.md` asks.

## Checks (command, exit code)

- `git rev-parse HEAD` — `2a125608…`, as given.
- `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) — exit 0, `0 error, 0 warn, 119 info`.
- In a worktree of the head, `.runs/review-whole/fixhead`, with `.the-way` a worktree of the submodule at `45802dc2`, `npm ci` exit 0:
  - `npm run --silent typecheck` — exit 0.
  - `npm test -- <file>`, each exit 0:
    - `tests/sim/`: `weapon-wear.test.mjs` (12 pass, 0 fail), `saved-game.test.mjs` (58/0), `saved-game-pieces.test.mjs` (14/0), `previous-programs.test.mjs` (31/0), `actions.test.mjs` (35/0), `piece-wear.test.mjs` (8/0), `pieces-run.test.mjs` (11/0), `skills.test.mjs` (26/0), `weapon-wear-runs.test.mjs` (9/0), `combat.test.mjs` (20/0);
    - `tests/view/`: `gear-lines.test.mjs` (12/0), `hand-piece-words.test.mjs` (6/0), `character-gear.test.mjs` (12/0), `character-gear-pieces.test.mjs` (4/0), `world-area.test.mjs` (20/0), `chronicle.test.mjs` (33/0);
    - `tests/balance/agreement.test.mjs` (15/0);
    - `tests/quality/test_function_and_file_size.py` (2 tests OK).
  - `node .runs/probe/probe.mjs` (after the build of the first test) — exit 0; result above.
- Not run: the full gate (the orchestrator's); a mutation run on `src/browser/sim/wear.ts` and `src/browser/sim/saved-game.ts` (not asked for here — the change of `blowLimit` is a one-line rule held by the stick's limit cases and the load's refusal cases).

## Working copies

- `.runs/review-whole/fixhead` (a worktree of `2a125608`, its `.the-way` a worktree of the submodule, and the probe `.runs/probe/probe.mjs` inside it): removed with `git worktree remove --force`, the `.the-way` worktree first through the submodule's repository, then `git worktree prune` in both. `git worktree list` no longer shows it. Remainder: none.
- The logs (`fix-*.txt`, `f-*.txt`, `fix-probe.txt`) stay in `.runs/review-whole/`, which git ignores.

## Unread material

- `.the-way/task-cycle/review/fix.md`, `reports/fix-whole-findings.md` and `reports/fix-whole-report.md`: read whole. The whole fix diff (`git diff b0f82275..2a125608`): read.
- `reports/fix-whole-handoff.md`: read only the passage on finding 2 (lines 57-64), found by search.
- `reports/fix-whole-agree-probe.mjs`: read whole. `reports/fix-whole-measure-clubs.mjs`: not read; its output is judged through the relations of the literals.
- The guidelines and foundation entries were read whole in my earlier review and addendum, and the fix changes none of their sentences beyond the three judged above.

## Searches not found or unclear

- None not found. Unclear: whether the plan's slice 2 sentence was actually narrowed in `plan.md`, or only read so in the fixer's report. Either way it changes no code; it is the orchestrator's to record.
