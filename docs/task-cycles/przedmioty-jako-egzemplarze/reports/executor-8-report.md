done with concerns

# Report of the executor of slice 8 — task `przedmioty-jako-egzemplarze`

## Commits

- `c2aadfba` — `feat: :sparkles: the character counts blows of the weapons counted in pieces alone, and the load refuses a document whose counts, slots and pieces of a kind kept piece by piece part (D-145, D-206, D-213, D-386, D-469, D-471)` (on `task/przedmioty-jako-egzemplarze`, on top of `4890491a`; the one commit of the slice).

Files changed (`git diff --stat 4890491a HEAD`: 10 files, 753 insertions, 249 deletions; per file: items.ts +7, saved-game.ts 109 changed, types.ts 28, wear.ts 47, saved-game-pieces.test.mjs 428, saved-game.test.mjs 164, weapon-wear.test.mjs 125, weapon-wear-runs.test.mjs 86, team.test.mjs 6, gear-combat-wear.test.mjs 2); production: `src/browser/sim/data/items.ts`, `src/browser/sim/types.ts`, `src/browser/sim/wear.ts`, `src/browser/sim/saved-game.ts`; tests: `tests/sim/saved-game.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/weapon-wear.test.mjs`, `tests/sim/team.test.mjs`, and two outside the slice's *Change* list (see Reach): `tests/sim/weapon-wear-runs.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`.

## What was done

- The character, the map run's character and the combat result hold counts of blows for the weapons counted in pieces only: `Wear = Record<CountedWeaponId, number>`; today that is the stick alone, the club's count left the state and the document.
- The load refuses as shape: a count of a kind kept piece by piece (chest, backpack of a map run, backpack of a combat result) that differs from the pieces listed beside it, one above, one below, or absent against a piece; a gear slot that names a kind kept piece by piece with no piece or with a piece of another kind; a slot that names a counted kind or nothing and holds a piece (the stick under the club's piece, an empty hand with a piece); a count of the club among the counts of blows (strict keys); the stick's count at its limit or above (unchanged check, still there).
- The version stays 14; the comment over the document in `tests/sim/saved-game.test.mjs` says that version 14 was rewritten without another rise because no saved game of version 14 exists anywhere before this change is merged.
- `npm run typecheck` passes with browser-view unchanged: `lostBlows(wear, item)`, `blowLimit(skills, weapon)`, `isWeapon` keep their signatures. The view therefore compiles and now reads 0 lost blows for the club (as the slice announced).

## Names chosen (the slice left the choice)

- `src/browser/sim/data/items.ts`: `type CountedWeaponId = Exclude<WeaponId, PieceKind>` (re-exported from `types.ts`). Rejected: a second mark in the data of a row — the exclusion follows from the one mark `keeping`, as D-469 wants.
- `src/browser/sim/wear.ts`: new `isCountedWeapon(item): item is CountedWeaponId` and `countedWeaponItems(): CountedWeaponId[]`; `newWear`, `lostBlows`, `repairedWear`, `sameWear` use them. `weaponItems` and `isWeapon` stay (used by `combat.ts`, the view). `lostBlows` returns 0 for a kind kept piece by piece (the view reads it until slice 10). `blowLimit` is unchanged in behaviour and signature; its comment now says what it gives for a kind kept piece by piece.
- `src/browser/sim/saved-game.ts`: new private `agreeCountsWithPieces(counts, pieces)` and `agreeGearWithPieces(gear, pieces)`; `wear()` reads `countedWeaponItems()`. Called in `team()` (chest, each character's gear), `combatResult()` (backpack, gear) and `plainMapRun()` (character's backpack, gear). Rejected: reading the agreement inside `pieceList`/`gearPieces` — those do not see the counts, and the order of reading would have tied them.

## Checks (command, exit code)

All run from the worktree root, one file per `npm test -- <file>`:

- `npm test -- tests/sim/saved-game-pieces.test.mjs` — exit 0 (14 tests). **Written first, seen failing:** with the slice's `src/` stashed (`git stash push -- src`, built and run, then popped) the log `.runs/executor-8/failing-first-pieces.log` shows exit 1 and 3 failing tests, each for the expected reason: "a count one above the pieces, in the chest" (the old load admits it), "the club in the main hand and no piece there, at the team's character" (admitted), "the team's character: precondition: the game holds the stick's count alone" (the old state still held `club: 0`). The case of states the game's own functions make (walk of a map run; loop's merge and death) passes on the old source too, as it is a guard that the strict load refuses no state the game makes, not a case of a new refusal.
- `npm test -- tests/sim/saved-game.test.mjs` — exit 0 (58 tests).
- `npm test -- tests/sim/weapon-wear.test.mjs` — exit 0 (12).
- `npm test -- tests/sim/weapon-wear-runs.test.mjs` — exit 0 (9).
- `npm test -- tests/sim/team.test.mjs` — exit 0 (27).
- `npm test -- tests/sim/previous-programs.test.mjs` — exit 0 (31).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0 (2 tests).
- `npm run typecheck` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0 ("0 errors").
- Also: `npm test -- tests/sim/gear-combat-wear.test.mjs` — exit 0 (10); `npx eslint` on the ten changed files — exit 0; `npx prettier --check src/browser/sim tests/sim` — clean.
- No new test file under `tests/`, so the two selection tests (`test_mutation_test_selection.py`, `test_node_test_selection.py`) were not run: nothing for them to see.
- No full gate was run. Beyond the Checks I ran (not the gate) `node --test tests/sim/*.test.mjs` after `npm run build`: 1327 tests, 0 fail (`.runs/executor-8/sweep2.log`); `node --test tests/balance/*.test.mjs`: 125 tests, 0 fail; `node --test tests/view/*.test.mjs`: 1981 tests, 10 fail (`.runs/executor-8/sweep-view.log`), listed next.

## Failing tests after the slice, with their result on the base

Measured on a worktree of the base `4890491a` (`.runs/executor-8/base`, node_modules by junction, built; removed):

- `tests/view/gear-lines.test.mjs` (4 tests), `tests/view/world-area.test.mjs` (1: "the line of gear stands right under the backpack line…"), `tests/view/character-gear.test.mjs` (4): pass on the base, fail after the change — announced by the slice's *Goal* (the view reads the club's wear from the count; slices 10 and 11 repair them).
- `tests/view/chronicle.test.mjs:423` "a real encounter whose first strike takes a club into the empty hand and breaks it gives the lines of the refill, the break and the next refill after its paragraph, once and in that order": **fails on the base `4890491a` too** (measured: `node --test tests/view/chronicle.test.mjs` on the base worktree gives 32 pass, 1 fail, this one). Cause (verified by reading the test): it gives the club a count of blows `wear.club = limit - 1` and expects that to break the club at the first strike; since slice 5 the club wears at its piece, so the count does nothing. Not mine and not in my *Change*; it is neither announced in any slice's *Goal* that I was given, so I leave it for the orchestrator (a candidate for slice 10 or 11, or a slice of its own).
- `tests/balance/agreement.test.mjs` passes (its `WORN = { stick: …, club: 4 }` is an extra key that the balance instrument passes through without reading); the Goal's "leaves it failing" did not happen.

## Own-work check

- Requirement most likely unmet: "States that the game's own functions make — a club made, put on, struck with to its break, repaired, brought out, merged at a loop's end, lost at a death — save and load (D-386)". The stricter load could refuse a state a game path makes with a count and its pieces parted. Check written: in `tests/sim/saved-game-pieces.test.mjs` the case "every game minute of a map run that made, put on, struck with to its break, repaired and brought out a club saves and loads back alike" walks a map run of Las (solving streak patched to 40 minutes for the test, restored in `finally`) with `advanceMinutes`, one game minute at a time, and after each minute saves, round-trips through JSON and loads; it asserts that the walk saw a club made, put on, broken, repaired, and a club brought out to the chest. The one thing set by hand is the wolf's attack at minute 16 (`activeCombat`), which the engine then resolves. The case "the states of an earning loop's start and of the merge of its map run, and of a death with a use left and with none, save and load back alike" does the same for `putOnPiece`, `startLoop`, `advanceLoopRun`, `endLoopRun`, `send`, `advanceMinutes` and `settleDeath`. It showed: every state loads. A scratch script (`.runs/executor-8/own-check.mjs`) also loaded the states after `putOnPiece` of a chosen piece, an exchange, `takeOffPiece`, `send`, `restart`, `end`, `startLoop` and `stopLoop`: all `ok`.
- Mutations I made in my head: the count compared with `>=` instead of `!==` (caught by "one below" and "a piece more"); the gear check only for `mainHand` (not caught by name — the data have the club only in the main hand, and the code loops over all slots of the data); the kind compared by piece kind not by slot item (caught by "the stick under the club's piece" and the empty-hand case); the chest compared only by count of the pieces total (caught: chest cases use the one kind, and `agreeCountsWithPieces` loops over each kind, but with only one kind in the data a mutant comparing totals would survive — no second kind kept piece by piece exists to tell them apart). The mutation tool (Stryker) is for the reviewer.

## Choices and adaptations

- Tests that the requirement changed, changed for a cause in the requirement (the club's count is no longer in the state, D-471/D-145 as changed): in `saved-game.test.mjs` the document of version 14 is built from the version-13 document with the club's count taken out of every `wear` (`stickCount`), `HEADQUARTERS` likewise; the crafted counts of blows are rewritten for the stick alone, the two crafted cases "count of the club above 20 without the rank" and the case "the club one blow below the 25…" are removed (the club has no count to bound, its piece's blows are not bound by skills), "the rank of „Mocne wiązanie” taken from the character" cases in `weapon-wear.test.mjs` removed for the same reason; the two tests that set the chest's counts apart from the pieces ("a chest holding exactly its capacity", "no piece anywhere", "a chest of 60 pieces") now set the pieces and counts together, as those holders must agree.
- A pitfall found in the fixture and kept in a comment: the `gearPieces` objects of the characters of `DOCUMENT` are one shared object after `structuredClone` (the default `NO_GEAR_PIECES`), so a test that sets a piece in one of them sets it in all three; the edge case puts a new object instead.
- Unchanged and noted: hand-built holders in other test files still carry a `club` key in `wear` (for example `tests/sim/actions.test.mjs`, `tests/sim/piece-wear.test.mjs`, `tests/sim/combat.test.mjs`, `tests/balance/agreement.test.mjs`, `tests/view/chronicle.test.mjs`); they pass because the engine spreads the key through, but the key is no part of the type any more. Not in my *Change*; I left them.

## Reach beyond the handoff

- `tests/sim/weapon-wear-runs.test.mjs` (in the slice's *Checks*, not in its *Change*): it failed after the change (four tests with `{ stick, club }` counts), so I updated its fixtures (`FRESH`, `HELD`, `RUN_WORN`) and rewrote one test ("one kind of weapon alone wore") to the two cases that remain: the stick alone wore, and the club alone wore, where the piece's wear stays with the piece and the counts stay as they stood.
- `tests/sim/gear-combat-wear.test.mjs:183`: one expected value `{ stick: 4, club: 0 }` → `{ stick: 4 }`; it failed after the change and is in no slice's *Change*.
- Read in full beyond the lines the handoff gave: `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md` lines 1–151 (the read tool returned that part at once; the handoff named lines 30–31 and 44), `guidelines/testing.md` whole (the handoff named it), `src/browser/sim/pieces.ts`, `src/browser/sim/program.ts` lines 360–430 (the repair refusal, to know what reads the count), `src/browser/sim/data/items.ts` lines 60–110 and 150–310, `src/browser/sim/data/maps.ts` 285–420 and `data/skills.ts` around the branch `repair` (to build the walk with a short solving streak and a character that may repair), `tests/sim/pieces-run.test.mjs`, `tests/sim/pieces-transfer.test.mjs` 1–587 and `tests/sim/reference-programs.mjs` (fixtures to copy the style from), `tests/quality/eslint-size-rules.mjs` 1–80 (the size rule: `saved-game.ts` is the file exception, the function threshold of 200 lines is not exceeded; `test_function_and_file_size.py` passes).
- Foundation entries: I did not open `foundations/decisions.md` for D-145, D-206, D-213, D-386 or the invariant `save-version` as separate reads; the guideline files and the test quotations carried the sentences I needed, and the foundation check passes with the `decision:` lines I kept or wrote. The test files quote D-145 sentences ("The stick and the club lose one blow of wear with each strike they deal", "The character holds the count of blows, one for each kind of weapon") that the foundation check still finds in the log.

## Left for others (stale text I saw and did not change)

- `guidelines/testing.md`, the row of `src/browser/sim/saved-game.ts` in "Trust boundaries": it lists "brak patyka albo tłuka wśród liczników" and "na granicy i ponad granicą ciosów broni" for the counts of blows, and the sentence about the club's count; the club has no count now. `guidelines/coding-saved-game.md` ("granicę ciosów każdej broni … D-145, D-379") says the same of every weapon. Neither file is in my *Change*; the foundation check does not fail on them. The task's *To do* 13 and the other slices own guideline edits; I name them so they are not lost.
- `src/browser/view/gear-lines.ts` and `character-gear.tsx` read `lostBlows(...)` for the club and now get 0 (announced; slices 10 and 11).

## Working copies

- `.runs/executor-8/base` — a worktree of `4890491a` with `node_modules` junctioned to the task worktree's; removed with `git worktree remove --force` and `git worktree prune`; the junction left behind was removed with `rmdir` (the target `node_modules` of the task worktree is intact, 268 entries). No remainder.
- Other files in `.runs/executor-8/` (logs, scratch scripts `explore*.mjs`, `own-check.mjs`, `edit*.cjs`, a backup of `saved-game.dist.bak`) are probes and outputs, ignored by git; they stay where they are. During one probe I patched `dist/browser/sim/saved-game.js` to print the refusal's stack and restored it from the backup at once each time; the next `npm test` rebuilt `dist`.

## Unread material

- `foundations/decisions.md` D-145, D-206, D-213, D-386 and `foundations/invariants.md` `save-version` and `foundations/part_map.md` lines 34–65: not read by me as such (see Reach); I relied on the guideline files, the quotations in the tests and the foundation check.
- `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`: lines 1–151 read; lines 152–247 not read (the handoff named lines 30–31 and 44 only).
- `tests/sim/saved-game.test.mjs`: read the header, lines 1200–1580, 1820–1860, 3840–4100, 4150–4540, 4628–4668 and the grep of every `wear`/`club` line; the rest of the 5578 lines (the documents of versions 1–12) not read, as they are old-version documents refused as `version`.
- `tests/sim/team.test.mjs`: read the changed lines and their surroundings (lines 74–130) only.
- `tests/sim/weapon-wear-runs.test.mjs`: read from line 1 to the end (line 456).

## Searches not found or unclear

- None unclear in the instructions. Found only that the handoff's *Goal* sentence "where `tests/balance/agreement.test.mjs` holds a count of blows of the club, it leaves it failing" did not come true (the test passes: its extra `club` key is carried through unread); nothing to repair there.
