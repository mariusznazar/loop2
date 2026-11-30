PASS c2aadfba61d2573a8caaa3157daebee0eab0ecd9

# Review of slice 8 — task `przedmioty-jako-egzemplarze`

Range `4890491a..c2aadfba` (one commit, `c2aadfba`), confirmed `git rev-parse HEAD` = `c2aadfba61d2573a8caaa3157daebee0eab0ecd9`; `.the-way` at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`.

Blocking findings: 0. Minor: 3. Out of scope: 1 (line of Declined to judge).

## What the slice does, checked against the Goal

- The counts of blows (`Wear = Record<CountedWeaponId, number>`) hold the stick alone at the character, the map run's character and the combat result; `newWear`, `lostBlows`, `repairedWear`, `sameWear` and the load's `wear()` read `countedWeaponItems()`, so a `club` key among the counts is refused by the strict key set (`src/browser/sim/saved-game.ts:789-799`). The stick's count at its limit or above stays refused (`:795`).
- `agreeCountsWithPieces` (`src/browser/sim/saved-game.ts:755-765`) compares, for each kind kept piece by piece, the count of the holder (absent = 0) with its pieces of that kind; it is called for the chest (`:615-617`), the backpack of every map run, the manual and each earning loop's, both going through `plainMapRun` (`:1231-1236`), and the combat result's backpack (`:973-976`). These are all four holders of pieces in `GameState` (`src/browser/sim/types.ts:201-203, 304-307, 550, 584`).
- `agreeGearWithPieces` (`src/browser/sim/saved-game.ts:772-780`) refuses a slot naming a kind kept piece by piece with no piece or a piece of another kind, and a slot naming a counted kind or nothing that holds a piece; called for each team character (`:598-600`), each map run's character (`:1237-1239`) and the combat result (`:977-979`). The three cases the review of slice 2 asked for — a stick in the hand with a club piece, an empty hand with a piece, a club in the hand with no piece — are each refused at all three gears, in `tests/sim/saved-game-pieces.test.mjs` „a hand that names the club with no piece, an empty hand with a piece, and a piece of the club under the stick are each refused whole as shape, in each gear”.
- The version stays 14. `origin/main` stands at version 13 (`git show origin/main:src/browser/sim/saved-game.ts`: `SAVED_GAME_VERSION = 13`) and 14 was raised on this branch by slice 2 (`89770a37`), so the exception of `guidelines/coding-saved-game.md:111-114` holds, and the comment over the document in `tests/sim/saved-game.test.mjs:124-128` names it.
- States the game makes save and load (D-386): `tests/sim/saved-game-pieces.test.mjs` walks a map run minute by minute that makes, puts on, breaks, repairs and brings out a club, and the loop's start, merge and a death with and without a use left; the executor's scratch (`.runs/executor-8/own-check.mjs`, read) also covers a chosen put-on, an exchange, a take-off, `send`, `restart`, `end`, `startLoop`, `stopLoop`. I looked for game paths that move a count of the club without its piece: `landUse` in `src/browser/sim/run.ts:292-420` takes counts only for fuel, lightable, food, healing, recipe uses and the repair's rope, none of which the club's row carries (`src/browser/sim/data/items.ts:176-200`); the craft goes through `madeInBackpack`. None found.
- Functions that browser-view calls keep their signatures: `npm run typecheck` exit 0.

## Trust boundary: hostile input at the new checks

The new code compares values the strict readers already admitted (`chest`, `backpack`, `pieceList`, `gear`, `gearPieces`), so it meets no raw value. My probe (kept as `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-8-probe.mjs`; its import paths are relative to `.runs/review-8/`, where it ran as `node .runs/review-8/probe.mjs` from the worktree root, exit 0) builds a game with three clubs in the chest, one put on and one taken on a map run, saves it, and replaces: the club's count in the chest and in the run's backpack by `"1"`, -1, 1.5, 2^53, Infinity, NaN, null, true, `[]`, `{}`, 61 and 1e400; an own `__proto__` key in the chest's counts beside the club and in its place; the main hand's item, at the team's character and at the run's, by `"club "`, `"Club"`, 1, `{}`, `[]`, `"constructor"`, `"__proto__"`, `"toString"`; the main hand's piece by `{}`, `[]`, 1, `"club"`, a piece of kind stick and a club worn to its blows; a club with its piece in a pocket; and a piece moved from the chest to the backpack with the counts left. Every one was refused with reason `shape` and none threw. The version-13 document and the old shape of 14 (a club count among the counts of blows) are refused, as `version` and `shape`, by the existing cases and by the new ones in `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game.test.mjs`.

## Changed invariant tests (`save-version`)

- `tests/sim/saved-game.test.mjs`: the `CRAFTED` entries of the counts of blows (`NOT_COUNTS`, `WEAR_PLACES_OF`) feeding „a crafted document of the current version is refused whole as shape”, rewritten for the stick, with the club among the counts now refused; the entries „… the club at its limit of 25/20 blows” and the two „count of the club above 20 without the rank” removed; „the counts of blows load at their edges …” lost its two club edges.
- `tests/sim/weapon-wear.test.mjs`: „a count of blows at its weapon's limit, below 0, …” (the club at its limit and the two cases of the rank of „Mocne wiązanie” taken away removed; the club counted beside the stick added) and „the counts of blows load back from the character …”.
- The removals have their cause in the requirement: the club has no count any more (D-471, D-145 as changed), so no count is bound by its limit or by the ranks; the limit of the stick, the one counted weapon, does not rise with the ranks. Accepted under „Changing an existing test” (`guidelines/testing.md:129-140`).

## Findings

### Critical

none

### Important

none

### Minor

1. **The guidelines still describe the club's count of blows.** `guidelines/testing.md:176` lists among the crafted cases of `save-version` „brak patyka albo tłuka wśród liczników” and „własne `__proto__` i klucz `constructor` obok broni i w miejscu tłuka”, and „na granicy i ponad granicą ciosów broni”; after this slice the absence of the club among the counts is the shape the load requires, the cases are named „… in place of the stick”, and the row names none of the new refusals (counts against pieces, slots against pieces). `guidelines/coding-saved-game.md:123-127` says the load checks „granicę ciosów każdej broni” with the ranks of „Mocne wiązanie”, now true of the weapons counted in pieces alone. A reader of either file would expect a document without a club count to be refused. Not in the slice's *Change* list; the executor names it too (executor report, „Left for others”). It must be corrected before the request (the return step or the slice that owns the guidelines), else the guideline row of the trust boundary names tests that no longer exist. Evidence: the two passages and `git diff 4890491a..c2aadfba -- tests/sim/saved-game.test.mjs`.
2. **The Verification of D-145 still speaks of two counts.** `foundations/decisions.md:7167-7170`: „„Załóż — Tłuk” over a worn stick and taking the club off on the screen Postać leaving both counts” and „… one kind alone worn included”; the character now holds one count, the stick's, and the tests were renamed accordingly (`tests/sim/weapon-wear.test.mjs` „„Załóż — Tłuk” in a turn over a worn stick leaves the stick's count …”, `tests/sim/weapon-wear-runs.test.mjs` „… the stick alone wore … the club alone wore leaves the count and carries the piece's wear”). The body of D-145 (`:7154`) already limits the count to a weapon counted in pieces, so the code agrees with the decision; only these verification phrases read as of two counts. Written by the plan's foundation step, not by this slice; for the return step.
3. **Hand-built holders in other test files still carry `club` among the counts of blows.** `tests/sim/actions.test.mjs`, `tests/sim/piece-wear.test.mjs`, `tests/sim/combat.test.mjs`, `tests/balance/agreement.test.mjs`, `tests/view/chronicle.test.mjs` (named by the executor; I did not open each). The type no longer has the key and the engine passes it through unread, so those fixtures describe a state the game cannot make and the load refuses; a reader may take the key for a count still in force. The `tests/view/chronicle.test.mjs` case near line 423 already fails for that reason (slice 14 by the plan). Not in this slice's *Change*.

## Declined to judge

- The failing `tests/view/gear-lines.test.mjs`, `tests/view/world-area.test.mjs`, `tests/view/character-gear.test.mjs` and the one case of `tests/view/chronicle.test.mjs`: announced by the handoff for slices 10, 11 and 14; not run by me.

## Mutation testing (`guidelines/testing.md:268-303`)

`node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/saved-game.ts:755-780,src/browser/sim/wear.ts:32-59,src/browser/sim/wear.ts:84-104"` — exit 0; 65 mutants, 57 killed, 8 survived, 0 no coverage. Each survivor classified:

- `src/browser/sim/saved-game.ts:762:31` (`held.filter(...).length` → `held.length`) and `:762:54` (filter predicate → `true`): equivalent with today's data — `piece()` admits only a kind kept piece by piece, and the club is the only one, so every listed piece is a club. It becomes a real gap when a second kind gets the mark (task 11); that task should add a case with two kinds.
- `src/browser/sim/saved-game.ts:777:28` (`kept.kind !== item` → `false`): equivalent today for the same reason — a piece in a slot naming the club must be of a kind kept piece by piece that fits the slot, so a club.
- `src/browser/sim/wear.ts:86:7` (three mutants of `repair === undefined || !isCountedWeapon(item)`): not reachable through the game — `repaired` calls `repairedWear` only after `repairRefusal` passes, which needs a repair mark, and no counted weapon has one. Behaviour not worth pinning.
- `src/browser/sim/wear.ts:97:7` (`repairedPiece`'s `repair === undefined` → `false`): code of slice 5, in my range only by the line span; equivalent today, as the club carries a repair mark.
- `src/browser/sim/wear.ts:103:10` (`every` → `some` in `sameWear`): equivalent with one counted weapon.

No survivor is a real gap in the behaviour this slice requires.

## Checks run

All from the worktree root `the task's worktree root`, one file per command:

- `npm test -- tests/sim/saved-game-pieces.test.mjs` — exit 0
- `npm test -- tests/sim/saved-game.test.mjs` — exit 0
- `npm test -- tests/sim/weapon-wear.test.mjs` — exit 0
- `npm test -- tests/sim/weapon-wear-runs.test.mjs` — exit 0
- `npm test -- tests/sim/team.test.mjs` — exit 0
- `npm test -- tests/sim/previous-programs.test.mjs` — exit 0
- `npm test -- tests/sim/gear-combat-wear.test.mjs` — exit 0 (changed by the slice outside its *Change* list)
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0
- `npm run typecheck` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, „0 errors”
- `node .runs/review-8/probe.mjs` (hostile input at the new checks, above) — exit 0, „all refused as shape, none thrown”
- StrykerJS on the changed lines (above) — exit 0 (a first attempt with `--incremental false` exited 1 at the config reader, an error of my command, and ran nothing)

Not run: the full `npm test` (the orchestrator's); `tests/view/*` (failures announced); `tests/quality/test_mutation_test_selection.py` and `test_node_test_selection.py` (the slice adds no test file: `git diff --stat` shows only modified files). The „written first and failing” claim of the executor I did not re-run on the base; its log `.runs/executor-8/failing-first-pieces.log` is named in its report and not read by me.

## Reach beyond the handoff

- `foundations/decisions.md:13204-13247` D-469, D-470, D-471 — the slice cites D-469 and D-471 as grounds of the new refusals.
- `foundations/decisions.md:7135-7150` (end of D-144) — reached by reading the range of D-145 from 7135.
- `guidelines/coding-content-data.md` whole — the slice changed `src/browser/sim/data/items.ts` (a type alias `CountedWeaponId`), a file of that kind; no rule of it is broken.
- `src/browser/sim/run.ts:230-420`, `src/browser/sim/program.ts:390-420`, `src/browser/sim/data/items.ts:176-216`, `src/browser/sim/saved-game.ts:120-420, 540-1530` — to find game paths that part a count from its pieces and the holders the load reads.
- `git show origin/main:src/browser/sim/saved-game.ts` and `git log -S"SAVED_GAME_VERSION = 14"` — to verify that version 14 exists only on this branch.
- `.runs/executor-8/own-check.mjs` — to judge the coverage of the executor's scratch check of game states.

## Working copies

- `.runs/review-8/` — logs of the checks, the probe and the Stryker log; removed with `rm -rf` on its full path; it no longer exists. The probe is kept as `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-8-probe.mjs`.
- StrykerJS made `.stryker-tmp/` by itself and removed it (absent after the run) and wrote `.runs/stryker/mutation.json` (the product's own tool output, left where the configuration puts it). `npm test` rebuilt `dist/` as it does. `git status --short` is empty after the review.

## Unread material

- `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`: lines 25-49 read (the handoff's 30-31 and 44 included); the rest not read.
- `tests/sim/saved-game.test.mjs`: the handoff's ranges 1206-1530, 4154-4290, 4675-4730 not read whole; I read the slice's diff of the file and its context lines.
- `guidelines/testing.md`: read whole (lines 1-510), but the table of rows of `account-server` (lines 205-248) only skimmed, as no rule of it reaches this change.
- `.runs/executor-8/failing-first-pieces.log` and the executor's other logs: not read.

## Searches not found or unclear

- The handoff's *Goal* says `tests/balance/agreement.test.mjs` may be left failing for a club count; the executor reports it passes (the key is passed through unread). Not run by me.
