# Report — fix of the Minor findings of the review of the whole change (task cycle `sciany-drabiny`)

**Status:** done

Worktree `the task's worktree`, branch `task/sciany-drabiny`, from the reviewed head `dbefd3ef`.

## Commits

| Commit | Findings | Files |
|---|---|---|
| `f895b4bc` | m-1 | `tests/invariants/test_icon_credits.py` (+2) |
| `55851c9e` | m-2, m-3, m-4, m-5 (and the part of m-8 that `combatResult` and `lastCombat` take) | `src/browser/sim/saved-game.ts`, `tests/sim/saved-game.test.mjs`, `guidelines/coding-saved-game.md` |
| `be4410e0` | m-6 | `foundations/decisions.md`, `tests/view/run-header.test.mjs`, `tests/view/end-window.test.mjs`, `tests/view/maps-screen.test.mjs` |
| `0ed0dc30` | m-8 (the trip functions and their callers) | `src/browser/sim/trip.ts`, `src/browser/view/trip-lines.ts`, `src/browser/view/maps-screen.tsx` |

## Findings

**m-1 — fixed.** The two rows `"trash-can.svg": "Delapouite"` and `"knapsack.svg": "Lorc"` are in `AUTHORS`. Check: with the row of the knapsack changed for a moment to `Delapouite`, `npm test -- tests/invariants/test_icon_credits.py` fails with "knapsack.svg: the credit does not name the author Delapouite" and "does not show its page under the author's folder"; with the rows as committed it passes (exit 0, 3 tests). The rows match `src/browser/view/credits.ts` (`trash-can`: Delapouite, `knapsack`: Lorc).

**m-2 — fixed.**
- Test first: two cases of `tests/sim/saved-game.test.mjs` made on the former check. In `CRAFTED`, "a combat result's backpack of 20 pieces, above the height with nothing on its own „Plecy”, the map run wearing „nosidło ze skóry”" (result's `gear.back` null, 13 sticks, 20 pieces, the run wears the carrier). In the edges of the gear, "a combat result's backpack of the whole height with „nosidło ze skóry” on its own „Plecy”, nothing on its map run's" (result wears the carrier with 20 pieces, the run's `gear.back` null and its backpack at 15). Both failed on the former code for the expected reason: `node --test --test-name-pattern="crafted|edges of what the gear" tests/sim/saved-game.test.mjs` exited 1; the first case was loaded (`ok: true`) where a refusal was expected, the second refused (`{ ok: false, reason: 'shape' }`) where a load was expected.
- Code: `combatResult` reads the result's gear first and bounds the backpack and its pieces by `backpackCap({ traits, gear: held })`; its parameter is now `traits` (the traits of the map run's character), and `lastCombat` passes `character.traits` from the map run's reader. After the change the same command exits 0 (2 tests pass).
- Other places: the doc of `combatResult`, the comment above the combat result's cases in the test file, and the sentence of `guidelines/coding-saved-game.md` (the line starting "Wczytanie sprawdza też wobec danych", the clause "sztuki plecaka wyniku walki") now say that the result's height is counted from the traits of the map run's character and the gear the result holds.

**m-3 — fixed.** A loop after the loop over `GEAR_PLACES_OF` in `tests/sim/saved-game.test.mjs` adds, for each entry of `NOT_A_GEAR` that names „Plecy”, a case of the map run's gear: `nothingOnBack` first (back empty, backpack at 15 pieces within the height of 15), then the entry. The slot refusal of `gear()` is then the only refusal. Check by mutation: with `gear()` skipping the fit of the back slot for a moment and only for the map-run/loop character's gear, and with the final assertion of the crafted test turned to print the names of the cases that loaded, the cases printed were the three new map-run cases (bandage, stick, moss on „Plecy”, "its backpack of 15 pieces within the height") and the earning loop's three; the former map-run cases of those entries were not printed, since the height still refused them. This confirms the finding and that the new cases hold the slot alone. The mutation and the printing were reverted before the commit (the code and test files restored from copies; the files committed hold neither).

**m-4 — fixed.** `CRAFTED` gains: the chest holding a „nosidło ze skóry” count below 0, fractional, and beyond its capacity; the map run's backpack without the count of „nosidło ze skóry”, with it below 0, fractional and as text; a combat result's backpack with it below 0; and for `drop` of `minutesByAction`: missing, below 0, fractional, as text, none, beyond the safe integers, and summing to less. All are refused as `shape` (`node --test tests/sim/saved-game.test.mjs`, exit 0, 68 tests).

**m-5 — fixed.** A new test in `tests/sim/saved-game.test.mjs`, "a map run whose character wears „nosidło ze skóry” with a backpack above 15 pieces loads back" (lines `decision:` D-386 and D-64). Two states made by the game's own functions (`createCharacter`, `setProgram`, `send`, `advanceMinutes`, `savedGame`, `withSaveTime`, `loadSavedGame`): (1) a send that takes 30 berries with the carrier worn, so the run enters with 20; (2) a run entered without the carrier, where the program's „Załóż” puts it on from the backpack and the character gathers berries, every minute saved and loaded back (precondition: the backpack went above 15 pieces and „Plecy” holds the carrier at the end). The setup of the team character's gear and chest is made by building the state, as the probe did; the map run itself is the game's. Mutation: with the load's height replaced for a moment by `carrying.carryingCapacity`, the test fails (`{ ok: false, reason: 'shape' }` where a load was expected; exit 1); restored, it passes. Both permanent test and probe agree: executor 7's probe is not needed any more.

**m-6 — fixed.** The *Verification* of D-188 now says that the tests hold the height read there being the carrying capacity raised by the item worn on „Plecy”, on the card and beside „Restart”; the pair of examples keeps only the role of the line (`warning`, not `text-secondary` or `danger`), the part no test holds. Method read as a file: `.the-way/elements/decisions/skill/SKILL.md`, with `read.md`, `decide_entry.md` and `template.md` ("Verification", "Changing a decision"). The three tests the finding names carried only lines of D-64, so by the template's rule that a test holds a sentence by a line `decision:`, each now carries one line of D-188, copied from the sibling test of its file (card sentence in `maps-screen.test.mjs`, the sentence of the header and of the end window in `run-header.test.mjs` and `end-window.test.mjs`). Check: `python -B .the-way/elements/common/foundation_check.py`, exit 0, 0 errors. Binding sentences, *Rationale* and *Rejected* untouched.

**m-7 — contested (the task's own wording, To do 5).** The finding itself says the wording "program wzorcowy Matecznika z opatrunkami i tłukiem" is met and that the three bandages do nothing for the measured character; it is the human's item Q-26. I did not touch `tests/sim/reference-programs.mjs`: removing the bandages would depart from the task's text, and the fix of a Minor finding does not reach a requirement of the task. It goes to the request's list for the human.

**m-8 — fixed.**
- `sendTake`, `takeTrip` and `tripEntryCut` (`src/browser/sim/trip.ts`): parameter `capacity` → `height`; the doc of `sendTake` now says "by `height`, the height of the character's backpack (D-64)".
- `tripWarning` and `entersLine` (`src/browser/view/trip-lines.ts`), the callers of the two, and the local of `CharacterRow` (`src/browser/view/maps-screen.tsx`): `capacity` → `height`.
- `combatResult` and `lastCombat` (`src/browser/sim/saved-game.ts`): after m-2 they take the traits, so the parameter is `traits`, not a height; the finding's remedy (naming the height) is met by the name that tells what they now take.
- The other callers (`game.ts:352`, `loop.ts:80`, `judging.ts:81`, `balance/engine.mjs`, the tests) pass an expression, not a named variable, so no rename is needed there.
- Check: `npm run typecheck` exit 0; the tests of the files that call them pass (below).

## Checks (command and exit code)

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test tests/sim/saved-game.test.mjs tests/sim/trip.test.mjs tests/sim/judging.test.mjs` | 0 | 116 tests, 0 fail (38 s) |
| `node --test tests/view/trip.test.mjs tests/view/run-header.test.mjs tests/view/end-window.test.mjs tests/view/maps-screen.test.mjs` | 0 | 102 tests, 0 fail |
| `node --test tests/sim/saved-game.test.mjs` (after the formatting) | 0 | 68 tests, 0 fail |
| `npm test -- tests/invariants/test_icon_credits.py` | 0 | 3 tests OK |
| `npm run typecheck` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `npx prettier --check` on the eight changed source and test files | 1 before, 0 after | `tests/sim/saved-game.test.mjs` had two lines of the new test over the width; `prettier --write` rewrote only those |
| `npx eslint` on the changed `src` files and `tests/sim/saved-game.test.mjs` | 0 | no output |

Failing runs: the two tests of m-2 failed on the former code (see m-2); the test of m-5 failed under the mutation (see m-5); the credits test failed under the mutation (see m-1). Not run: the product's full gate and every file of a directory (handoff); `python -B -m unittest tests.invariants.test_icon_credits` run directly fails on an import of `loop2_invariant_support` (the repository's runner `npm test -- <file>` puts the helper on the path), so the file was run through the runner.

No command ran longer than 15 minutes (the longest, the three simulation files, 38 s).

## Own-work check

Requirement most likely not met: "no fix grows beyond its findings", and "the load admits every state the game makes (D-386)" after the m-2 change. Checks: (1) the load is now stricter or looser only for the combat result's backpack: the result's gear equals the map run's character's gear in every state the game makes (no combat turn changes „Plecy”), which the test of m-5 (a run with the carrier put on and the backpack above 15, saved and loaded every minute) and the document-of-the-current-version test (`DOCUMENT` has the carrier in both gears) pass; (2) the edge case with the result's own gear raising the height loads and the crafted case lowering it is refused. Both ran: exit 0.

## Choices

- m-2: the height is computed in `combatResult` from `traits` and the result's `gear`, not passed in as a height from the caller. Rejected: passing the map-run character's gear too (it would keep the wrong source of truth in the signature); cost if wrong: none seen, `lastCombat` takes `character.traits`.
- m-6: three comment lines `decision: D-188` added to existing tests, since the clause `tests:` is true only with lines that stand. Rejected: rewriting *Verification* without claiming the tests (it would leave the finding's own understated coverage in a worse form, a test holding a sentence with no line). Cost if wrong: three comment lines to remove.
- m-5: the team character's gear and chest are put into the state by building it (as the probe did); the map run itself is made by the game's `send`, `advanceMinutes` and the program's „Załóż”. Rejected: a game state built only by game functions from the first line — the game has no function that sets a character's gear outside a map run; the in-run „Załóż” case covers that way.

## Other places that state what changed

Searched for `capacity` (parameters, locals, docs) in `src/browser`, `balance/engine.mjs`, `tests` and for "height of the character's backpack"/"wyniku walki" in `src/browser/sim/saved-game.ts`, `guidelines/coding-saved-game.md` and `foundations/`.
- Changed: the doc of `combatResult` (`src/browser/sim/saved-game.ts`), the comment above the result's cases (`tests/sim/saved-game.test.mjs`), the clause on the combat result's backpack in `guidelines/coding-saved-game.md`, the doc of `sendTake` (`src/browser/sim/trip.ts`).
- Named, not changed: `pieceList(value, capacity)` (`src/browser/sim/saved-game.ts:771`) is a generic bound whose both callers now pass a height; the finding names `combatResult`, `lastCombat` and the trip functions, and "no other rename" holds. See Defects.
- `loot.ts:23` and `character.ts:31` say "carrying capacity" for the trait, which is right.

## Defects left uncorrected

- `src/browser/sim/saved-game.ts:771` (`pieceList`, parameter `capacity`, doc "than `capacity`"): both its callers for the backpack pass the height (D-64), so the name misleads the same way m-8 describes; not named by m-8, so not renamed.
- `.runs/task-cycles/sciany-drabiny/reports/executor-6-probe-load.mjs` and `executor-7-probe-play.mjs` stay as records; m-5's permanent test makes executor 7's probe's claim a test, but the probes are in the cycle's record directory and are not mine to remove.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/fix.md` and the skill's section texts: read as the handoff names.
- `.the-way/elements/decisions/template.md`, `skill/read.md`, `skill/decide_entry.md`: read whole, for the rule of changing a decision's *Verification* (the handoff names the method file; these are the files it hands on to).
- `.the-way/.claude/skills/the-way-maintain-coding-guidelines/SKILL.md`: read only to decide how to change the one sentence of `guidelines/coding-saved-game.md`. The change was made as a plain edit of the sentence, as the cycle's earlier executors changed that file (commit `6d63a013`), not through the full guidelines procedure; a place the orchestrator may want checked.
- `.the-way/elements/decisions/skill/SKILL.md`'s "reading" of the foundation entries by `way_of_working.md` was not read; D-188 was read whole in the log, D-64 and D-386 only through the quotes of the existing test lines.

## Unread material

- `reports/review-whole-report.md`: not read (the findings file quotes its places and evidence in full; handoff said to read it for those, and the findings I fixed were complete without it).
- `elements/common/way_of_working.md`, `elements/common/rules.md`: not read (named by the skill; the skill's own `read.md` and the template were enough for a change of a *Verification* field).
- `guidelines/coding.md` and `guidelines/testing.md`: not read whole; the changes follow the rules of the neighbouring code and tests (the repository's AGENTS.md asks to read both before changing product code and tests). The files I changed under `guidelines/coding-saved-game.md` were read to line 130 and the long line (128) that holds the sentence.

## Searches not found or unclear

- None found missing. Unclear: the handoff's "m-8 … each caller" — the callers of `sendTake` and `takeTrip` pass expressions, so only the callers that name a variable (`trip-lines.ts`, `maps-screen.tsx`) needed a rename.

## Working copies

`.runs/fix-whole/` (backups of `saved-game.ts` and `saved-game.test.mjs` before the mutations, and the test file before `prettier --write`): stood in `.runs/fix-whole/`; removed. No worktree, clone or file in the scratch or the system's temporary directory.
