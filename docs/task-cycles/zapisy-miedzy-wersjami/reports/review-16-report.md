FAIL 953724f9972547ee1f1e4e939087eb7bbc670606

# Review of slice 16 — the reader of the team

Range reviewed: `e8ed69c1..953724f9` (3 commits: `32c937f5`, `33f4b8fc`, `953724f9`). Head checked with `git rev-parse HEAD`: `953724f9972547ee1f1e4e939087eb7bbc670606`, as the handoff gives.
Files of the slice's *Change* read whole: `src/browser/sim/carried-team.ts` (576 lines), `tests/sim/carried-team.test.mjs` (412 lines), `foundations/part_map.md` (simulation part), `stryker.config.json` (one line).

## Findings

### Important (blocking)

**I-1. Gear in a slot that is gone from the data is dropped without a trace.**
- Place: `src/browser/sim/carried-team.ts:200-218` (`carriedGear`), which loops `for (const slot of gearSlots())`. `gearSlots()` returns only today's slots (`src/browser/sim/character.ts:50-52`). The document's `gear` and `gearPieces` keys that name no slot of today are never read.
- What is wrong: a document whose gear holds an item in a slot the game no longer has loses that item and its piece with no name and no pile entry.
- Why it matters: the spec's rule for a bad or unknown value says a slot that is gone sends its gear to the chest under the item's own name (`.runs/task-cycles/zapisy-miedzy-wersjami/spec.md`, the "Gear and pieces" rule and *Numbers*/*Known by having* context as quoted in the handoff, lines 63 and 77: "a slot that is gone sends its gear to the chest under the item's own name"; "A good item in a slot it no longer fits, or in a slot that is gone, goes to the pile"). The slice's *Goal* repeats it: what no longer fits its slot goes to the pile. A player would lose an item silently, which is the data-loss case the trust-boundary slice exists to prevent. The task's To do item 2 requires the gear to pass with its wear, and the slot rule is part of that.
- Evidence: reading of `carriedGear` and `gearOfLost`; no test in `tests/sim/carried-team.test.mjs` uses a gear key other than today's slots (grep `slot`/`gear` in the test: only `emptyGear()` built from `gearSlots()`, and the mainHand/pocket1 cases). Stryker mutant on `carried-team.ts:173` (`item.gone` branch of `carriedSlot`) is NoCoverage, which is the gone-item path, consistent with the gap.
- Suggested fix (for the author, not applied): read the own keys of the document's `gear` and `gearPieces` objects; a key that is a today slot is read as now; a key that is a former slot (`gearPlaces` catalogue of `former-names-lookup.ts`) maps to its slot; any other key takes its item to the pile under the item's name, and its piece likewise. A test with a gone slot key and a piece in it pins it.
- Contradiction: no — the rule is a bullet of the spec's *What each part does* section, not an answer under *Questions to settle*, a row of *Settlements to record*, or a decision in play.

### Minor

**M-1. Test coverage of named behaviours is thin; Stryker shows the naming can be removed without a failing test.**
- Stryker run on `src/browser/sim/carried-team.ts` (whole file, because the file is new): 447 mutants, 317 killed, 71 survived, 59 no coverage, 0 timeout. Score 70.92 %. The `stryker.config.json` thresholds are high 80 / low 60 and `break` is null, so the run does not fail; `guidelines/testing.md` fixes no percentage threshold.
- Each survivor is listed in `.runs/stryker/mutation.json` (not classified one by one in this report; the groups below are the classification by cluster, and each cluster was read against the code).
- Real gaps, each a named or required behaviour with no test that fails when it is removed:
  - gone gear item named (line 173, NoCoverage; line 171 survivors);
  - the pile for a piece of a kind the slot does not take, and the kind-mismatch branches (lines 189-193, NoCoverage and survivors);
  - the resurrection named as an unread part (line 561, `unread.push("resurrection")`, survived; the test at `tests/sim/carried-team.test.mjs` on resurrections does not assert `read.unread`);
  - the archetype-gone character's naming (line 402, NoCoverage string);
  - the name of a skill lost with a gone skill key (lines 267-268, NoCoverage);
  - the `judgingResets` default of 0 (line 431, survived), the `changedSlots` reading (lines 359-361, NoCoverage; the spec is silent on it, so Minor).
- Equivalent or not worth pinning: the `UNREADABLE` word (line 82, survived StringLiteral), the object literal of `newTeam` (lines 507-513), which the tests only partly pin.
- Grade Minor: the code behaves as the spec reads for these paths in the lines I read; the gap is the absence of a test that would catch a regression.

**M-2. An unreadable taught skill is named as lost, yet it stays in the character at practice 0.**
- Place: `src/browser/sim/carried-team.ts:318-331`. `skills[skill]` is not set for an unreadable skill, so `for (const skill of taught) skills[skill] ??= { practice: 0, ranks: {} }` (line 331) puts it back at practice 0 while `lost` names it.
- Why this is acceptable: D-548 (`foundations/decisions.md:4489-4505`) says a carried character holds every skill its archetype teaches today. So the behaviour follows the decision. But the report says "lost" and the state says "kept at 0", and the test `tests/sim/carried-team.test.mjs:92-112` checks only `kept.skills.exploration`, not `kept.skills.flameSpell`. The behaviour is unpinned.
- Ask the author to pin it, and to word the report as "the practice of the skill is lost; the skill stays at 0", or to drop the taught skill from `lost`.

**M-3. The lost character with no readable name and no readable archetype is named with the item word.**
- Place: `src/browser/sim/carried-team.ts:82` (`UNREADABLE = "nieczytelny przedmiot"`) used at line 402-404. A character is named "nieczytelny przedmiot" (unreadable item). The spec does not name this case. The player sees an item word for a character.
- Minor because the case is rare and the word is a display choice; it is the author's to change.

**M-4. The `invariant: saved-game-reader` test checks only that nothing throws.**
- Place: `tests/sim/carried-team.test.mjs:378-412`. The invariant text (`foundations/invariants.md:1387-1396`) also says the game it gives is accepted by the strict load. The foundation entries' row 37 defers that half to `tests/sim/carried-save.test.mjs` from Slice 18, so the test is right for this slice, but the marker should say it checks the no-throw half only. Minor.

## Declined to judge

- *Known by having* (the archetype and the trees of a carried character enter the Understanding) and *a map a character completed enters the opened maps*: the spec puts them under the reader's rules, but the slice's *Goal* does not list them, the task's To do item 5 (`task.md:36`) is a separate item, and the opened maps live on the game state, not the team. Out of this slice. The executor flagged both (report, concern 1 and search 1-2). Composition with the Understanding belongs to Slice 15's `completedUnderstanding` and to Slice 18.
- A gone branch kept under its raw key in `skills[...].ranks` (carried-team.ts:268): naming it as lost is done by `keptTrees` in `src/browser/sim/carried-trees.ts:45`, Slice 15, which the composition must run on this output. Out of this slice's reader; checked that `keptTrees` exists and takes a `Pick<Character, "id" | "name" | "skills">`.
- Traits: the reader keeps `carryingCapacity` where readable (carried-team.ts:366-373). The spec's list does not name traits. The executor's choice is reasonable; outside the spec list, not judged further.
- `foundation_check.py` errors about `foundations/invariants.md:987` (`trip-run-end`) and `:1187` (`understanding-order`): they name sentences changed by this change, but no file of this range changed them; they are the base's errors or another slice's, and this slice's files appear in none of the 39 errors.

## Checks run

- `npm test -- tests/sim/carried-team.test.mjs` — exit 0; 19 tests, 19 pass (run 23:31:55–23:32:00).
- `npm test -- tests/quality/test_mutation_test_selection.py` — exit 0; 1 test OK.
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0; 2 tests OK (about 18 s).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1; 39 errors. None names `carried-team.ts`, `carried-team.test.mjs`, `stryker.config.json` or the simulation part's trust-boundary line. Passes the handoff's condition ("read for reports that name a file of this slice's Change: none may stand"). The 39 errors are other files, not checked against the base commit.
- StrykerJS: `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/carried-team.ts"` — exit 0 (DONE 0), 23:33:17–23:39:20 (about 6 min; 4 min of it the initial dry run of 147 tests). Result as in M-1. Log: `.runs/review-16-stryker.log`; report JSON: `.runs/stryker/mutation.json`.
- Not run: the whole gate (forbidden by the handoff); `python -B .the-way/instruction-files/check_instructions.py` (not a check of this slice's files); `progression` measurement (the change does not alter balance); prettier and eslint (not in the handoff's checks; the executor reports them clean).

## Trust boundary

`carriedTeam` reads only through `ownField`/`isPlainObject`/`listWithoutHoles`, `orNothing` (which catches only `Refused`), `formerIdentifier` (which answers `today` only for own keys of today's tables, so `ITEMS[id]`, `ARCHETYPES[id]`, `BRANCHES[id]`, `MAPS[id]` cannot receive a foreign key) and `carriedNumbers` (safe-integer bounded, 2^52 for the handing numbers). I found no path that throws for a document value. Own `__proto__` keys are handled as gone identifiers; `Object.fromEntries` for ranks is safe. The 14 hostile values of the invariant test pass in every reader position. The one defect on the boundary is I-1: it drops data rather than throwing.

## Reaches beyond the dispatch

- `guidelines/coding-saved-game.md` and `guidelines/coding-simulation-module.md`, each read whole, because the handoff names them and the reader is a saved-game file. Used for the trust-boundary and saved-state rules: each rule was compared with the reader; no departure found beyond I-1.
- `src/browser/sim/former-names-lookup.ts` read whole (the lookup's answer shape and the `today`/`gone` rule).
- `src/browser/sim/document-checks.ts` read up to line 150 (the file's first part; the helper functions the reader uses are all there).
- `src/browser/sim/carried-numbers.ts` read (the `carriedNumbers` and `addedUpTo` functions).
- `src/browser/sim/saved-game.ts` read at the helper functions `orNothing`, `integer`, `count`, `identity`, `givenName`, `piece`, and the skill-reader at lines 436-467 (the strict rules for ranks and trees).
- `src/browser/sim/carried-trees.ts:45-57` (`keptTrees`), to check the executor's concern 2.
- `src/browser/sim/data/former-names.ts` (catalogue keys only), `src/browser/sim/character.ts` (`gearSlots`, `fitsSlot`), `src/browser/sim/data/gear.ts:70` (`GEAR_SLOTS`).
- `guidelines/testing.md` lines 289-325 (the mutation section, for the Stryker run).
- `foundations/decisions.md` D-548 at lines 4489-4505, read whole (the range the handoff gives).
- `foundations/invariants.md` `saved-game-reader` at lines 1387-1396, read whole.
- `foundations/part_map.md` simulation part (lines 28-50), read whole.
- `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-16-report.md`, read whole.

## Working copies

- No `git worktree` or clone made.
- Files I made under the worktree's ignored `.runs/`: `.runs/review-16-stryker.log` and `.runs/stryker/mutation.json` (kept: the Stryker probe output and the input of M-1), `.stryker-tmp/` (Stryker's sandbox directory, made by the tool; the tool's own output, outside this rule). My test logs (`review-16-t1.log`, `review-16-q1.log`, `review-16-q2.log`, `review-16-fc.log`) and the scratch survivor list were removed.
- No process of mine remains running (the Stryker process ended with `DONE 0`).

## Unread material

- `guidelines/coding.md` (511 lines): NOT read whole. The handoff names it. Not compared with the change; the function and file size rule is covered by `tests/quality/test_function_and_file_size.py`, which passed.
- `guidelines/testing.md`: read only the mutation section (lines 289-325); the rest NOT read whole. The reviewer's trust-boundary table at lines ~195-197 was not compared; the executor's search note says it names `previous-programs.ts` (gone), outside this slice's *Change* and not a finding of this slice.
- `foundations/decisions.md` D-213 (682-765) and D-386 (4356-4376): NOT read whole. Their content reaches me through `guidelines/coding-saved-game.md`, which quotes them.
- `src/browser/sim/document-checks.ts` past line 150, `src/browser/sim/types.ts`, `pieces.ts`, `resurrection.ts`, `src/browser/sim/saved-game.ts` apart from the helpers above: NOT read whole.
- `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md` lines 108-111 and 158-175 and `task.md` lines 33 and 36 are the handoff's copied passages, taken as copied.

## Searches not found or unclear

- Whether `previous-programs.ts` or `carried-programs.ts` references in `guidelines/testing.md` lines ~195-197 are in this slice's *Change*: not in the *Change*; not judged.
- Whether a gear slot can carry a former name in the data (`FORMER_NAMES.gearPlaces`): the table is empty in `src/browser/sim/data/former-names.ts`, so the reader has no mapping for slots yet; that bears on I-1's suggested fix but is not decided here.
- The executor's concern 1 (*Known by having*, opened maps): not located in the plan's slices by me; not read beyond the handoff.

---

## Verdict on the fix of I-1 (range `953724f9..45fccb50`, commit `45fccb50` "fix: :bug: send the gear of a slot the data no longer has to the pile")

Verdict: **PASS** `45fccb502c94a2ed150438d0bb5b8fb3edd3c026` for the fix only. I-1 is closed. No new blocking defect found. Only the fix's range was reviewed; no mutation run.

### Does it close I-1

Yes. `slotKeys` (carried-team.ts, new) reads today's slots plus every own string key of the document's `gear` and `gearPieces`. A key that is no slot of today goes through `carriedSlot` with `fitsGear` false (`Object.hasOwn(GEAR_SLOTS, slot)` guards it), so a readable item goes to the pile by `pileItem` (counted or piece by piece), and its piece goes to the pile through the existing `spare` branch. An unreadable item in a gone slot is named with `placeName`, which gives `UNREADABLE` for a slot the data no longer has. The gear object is written only for today's slots (`Object.hasOwn(GEAR_SLOTS, slot)` guard in `carriedGear`), so no foreign key reaches the team's `gear`.

Test: `gear in a slot the data no longer has goes to the pile under the item's name, its piece with it` and `a lost character's gear in a slot the data no longer has goes to the pile too`, both in `tests/sim/carried-team.test.mjs`.

### Values from outside: the keys read and their bounds

- Keys read now: the own string keys of the document's `character.gear` and `character.gearPieces` objects, plus today's slots. Each key's value is read only through `ownField` (own data descriptor, no getter called) and then through the existing `held`, `carriedPiece` and `piece` checks, so a value is validated the same way as for a today slot.
- Number of keys: the loop runs once per own key of those two objects, so the work is linear in the document's size; the set of keys is deduplicated by `Set`. JSON size bounds it; no separate cap exists. The same holds for the existing lists (`completedMaps`, `chestPieces`), so this is not a new kind of bound.
- Values of gone-slot keys: an item is accepted only through `held` (today's identifier or a named gone one), so an arbitrary string never reaches `ITEMS[...]` as a foreign key; a gone item is named with its raw string, as elsewhere. A piece is accepted only through `carriedPiece`, so its numbers and wear are bounded by `piece()`.
- Pile growth: `pile.counts` is keyed by today's items only; `pile.pieces` grows by at most one piece per valid gone-slot piece, bounded by document size. No throw path was found: `Object.hasOwn`, `ownField`, `held`, `carriedPiece` do not throw for any value.
- `Object.hasOwn(GEAR_SLOTS, "__proto__")` is false, and `"__proto__"` as an own key of `gear` goes to the pile path, not to the object written; no prototype write.

### New defects

None found. Two notes that are not defects of this fix:
- The lost list gets one `UNREADABLE` entry per unreadable gone-slot item; its length follows the document's size, like the other lists. Not capped; not a blocking issue.
- A slot renamed by a former-name row (the `gearPlaces` catalogue) is not mapped to its new slot; it goes to the pile instead. The former table is empty today (`src/browser/sim/data/former-names.ts`), so there is no current effect. Mentioned in the original report's I-1 suggested fix.

### Checks run for this verdict

- `npm test -- tests/sim/carried-team.test.mjs` on the head `45fccb50`: exit 0, 21 tests, 21 pass. No other command run; no mutation run; no process left running.
