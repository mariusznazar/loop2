FAIL 0395db740f4427499d4b57b515c9337f4e5fe48f

# Review of slice 17 — the reader of the outings of an old document

Range `45fccb50..0395db74` on `task/zapisy-miedzy-wersjami`. Head checked with `git rev-parse HEAD`: matches.

Counts: blocking 2 (Important), Minor 3, out of scope 0.
Check result: focused tests 16/16 pass; the two quality tests pass; the foundation check exits 1 with 39 errors, none naming a file of this slice. StrykerJS did not complete (its initial run timed out), so the mutation check is unverified.

## Findings

### 1. Important — an end field that is absent reads as a run going on, so its gear comes back again

- Place: `src/browser/sim/carried-outings.ts:169-187` (`endOf`), used at `:284`; the loop rule at `:305` (`going = death === null`).
- What is wrong: `endOf` treats a `death` or `completion` that is not null and is not undefined as ended. An absent key (undefined) on both fields returns `null`, which the closing reads as "going on". A run with a death or completion of any other value (`0`, `"x"`) reads as ended and gives nothing back. The two readings of an unreadable end are opposite. Missing keys are therefore the one unreadable shape that gives gear back.
- Why it matters: the closing (`src/browser/sim/closed-outings.ts:97` and `closeRun`) returns the run character's gear and backpack for a run that is going on. A run whose end already gave the gear back (its character still holds the gear in the document) would hand the same gear back a second time, which duplicates items. The strict load refuses such a document (`src/browser/sim/saved-game.ts:1263-1264` lists `death` and `completion` in the exact-keys check), so this is reachable only through the carry, which reads old documents leniently. A crafted save can reach it. This is the executor's concern 3, and it is a real defect, not only a risk.
- Probe (run on the built `dist`, scratch script removed afterwards): a manual run with both keys deleted, `mainHand: "club"` on its character, listed in the team → `run.end` is `null`, and `run.holding.onCharacter.gear.mainHand` is `"club"`. A run with `death: 0` → `{kind: "death", settled: false}`. A run with `completion: "x"` → `{kind: "completion", settled: false}`.
- Spec reading: spec.md lines 176-199 defines a run as ended when death or completion "is held and is not null", and says an outing whose own data are unreadable "gives what can be read of it and ends". A missing key is an unreadable end, so it should not produce a gear return. The fix belongs to this slice's reader: an absent end field should be a third reading (unreadable end, no gear returned, its gear still given as read), or the closing must be told not to return gear for an unreadable end. The loop rule at `:305` treats an absent field the other way (no practice paid), which is the safe direction and should match the manual run.
- Contradiction: no (the spec does not settle a missing key; it names the unreadable case, which this does not follow).

### 2. Important — the unreadable gear of a lost character is dropped without a name

- Place: `src/browser/sim/carried-outings.ts:160-165` (the branch for an unlisted character returns `lost: []` and drops `read.lost`); the cause is `src/browser/sim/carried-team.ts:247-260` (`gearOfLost`), which returns the pile only and no names.
- What is wrong: a gear item whose id is gone or unknown, on a character the team no longer lists, vanishes with no entry in `lost`. The same item on a listed character is named (`carriedGear` names gone items, `carried-team.ts:161-190`). The probe: a run whose character (id 9, not listed) has `mainHand: "nosuchitem"` → `lost: []` and an empty `holding.pile`.
- Why it matters: the reader's `lost` is the list of what the player is told cannot be kept (spec: "named in Przepadło"). Silently losing an item, while the same loss is named for a listed character, is a swallowed error in a trust-boundary reader. This is the inconsistency the reader is supposed to keep out.
- Fix note: the outing reader cannot recover the name alone; `gearOfLost` (Slice 16's file, `carried-team.ts:247-260`) must return names, and `readOuting` must keep them. The slice's own part of the fix is to stop discarding `read.lost` for the unlisted branch.
- Contradiction: no (the spec does not state this case; it is an unmet expectation of the naming rule).

### 3. Minor — pile convention between the readers (executor's concern 1)

- Judgment: the outing reader's `withPieceCounts` (`carried-outings.ts:97-104`) is correct. The chest reader (`carried-team.ts:476-501`) counts a kind kept piece by piece once per piece, and `closed-outings.ts` `gearGoods` (`:45-53`) counts every gear item, so `Goods.counts` includes the piece kinds. The team reader's `pile` (`pileItem`, `carried-team.ts:103-110`) does not count them. The reader's own pile is therefore in the closing's convention; `team.pile` taken raw is not.
- Condition for Slice 18: it must not pass `CarriedTeam.pile` raw to `closedOutings` as `given`. `deposited` clips by `counts`, so a raw pile would lose the piece-by-piece kinds from the fit. Slice 18 uses one convention; the executor's suggestion (fix the convention where `Goods` is built) is the right one, and it is Slice 16's file.
- Grade Minor for this slice. It becomes Important if Slice 18 uses the raw pile.

### 4. Minor — lost characters' names and practice are not reported (executor's concern 2)

- Place: `carried-outings.ts:160-165` and `:313-317`.
- The character of an outing the team no longer lists is named nowhere in `lost`; its practice is paid as nothing, which the spec requires ("gives its gear and backpack and no practice"). The spec does not require naming it. Accepted as Minor; a named note in the report to the player would be the improvement.

### 5. Minor — the ended manual run still carries its gear in `holding`

- Place: `carried-outings.ts:44-51` and `:281-290`.
- `holding.onCharacter` and `holding.pile` are filled whether or not the run ended. The spec gives nothing back for an ended run ("nothing is given back, since the end already gave it"). The type says nothing about this, so Slice 18 has to know that `end !== null` means the gear is not returned. Put that rule in the comment on `CarriedRun.holding`.

## Declined to judge

- Duplicate character numbers in the document (executor's concern 4): the first holder keeps the number, as the team reader does (`carried-team.ts` `carriedNumbers`). Consistent with the team reader; not judged here.
- Copy name when the copy's program is gone (executor's concern 5): the name follows the rule in the spec (the name the program had when deleted, or the suggested name). Matches `copyOf` and the spec; not judged.
- The 39 foundation-check errors in other files: not judged, since none names a file of this slice (see checks).

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/carried-outings.test.mjs` | 0 | 16 pass, 0 fail |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | 1 test OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 39 errors; `grep` for `carried-outings`, `part_map.md`, `stryker.config` in the output: none |
| Probe of the reader on `dist` (scratch script, edge inputs) | node | Findings 1, 2 and the probes listed above; probe file removed |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/carried-outings.ts"` | 0 (after the run failed) | Not completed: "Initial test run timed out" after about 5 minutes in the dry run, 214 mutants instrumented; no mutation score. Unverified. |

Unchecked: the mutation check (StrykerJS) — the dry run timed out in this session, so no survivors list exists. The foundation-check errors were not compared with the base commit, so I cannot say whether they predate the branch; they name no file of this slice. The full gate and any `progression` measurement were not run (the handoff forbids the gate; the change does not touch balance).

## Reaches beyond the dispatch

- `src/browser/sim/closed-outings.ts:84-140` (`closeRun`, `closeLoops`, `returnGear`) read to check how the closing consumes gear and practice; the loop rule `run.death === null` at `:131` matches the reader's `:305`.
- `src/browser/sim/carried-team.ts:96-112, 247-260, 404-470, 470-502, 520-600` read for the pile, the lost-character path and the chest reader.
- `src/browser/sim/saved-game.ts:1263-1264` read for the exact-keys list of a run, to judge reachability of finding 1.
- `foundations/part_map.md:42-48` read; the one-line change is correct (the file is placed in the simulation Trust boundary).
- `guidelines/testing.md:289-312` read for the StrykerJS rule for changed simulation files.

## Unread material

- Foundation entries of the handoff (rows 31, 37, 42; `foundations/decisions.md:682-765` D-213 and `:4470-4488` D-546; `foundations/invariants.md:1387-1396` saved-game-reader): not read whole. Spec and task passages were read as the handoff copies them. The judgment on finding 1 rests on the spec passage (lines 176-199) and the code, not on D-546's wording.
- Guideline files `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`: not read; the review did not check the code against them.
- `guidelines/testing.md`: read only at lines 289-312 (the StrykerJS section).
- `src/browser/sim/saved-game.ts` and `src/browser/sim/document-checks.ts`: read only at the lines cited above, not whole.
- Test file `tests/sim/carried-outings.test.mjs`: read the header, fixtures and the list of test names; the bodies of the tests were not read whole.

## Searches not found or unclear

- Whether the 39 foundation-check errors predate this branch: not established (no base-commit run).
- Whether the closing (Slice 18's consumer) returns gear for an ended run: the consumer is not in this range; the reading here is from `closed-outings.ts`.

## Working copies

- `.runs/review-17/` — outputs of the checks (`t1.txt`, `t2.txt`, `t3.txt`, `fc.txt`, `stryker.txt`) kept; the probe script was removed.
- The Stryker sandbox `.stryker-tmp` was removed. No worktree or clone was made; no process was left running.

---

# Verdict on the fix 236d4508 (range 0395db74..236d4508)

FAIL 236d4508f1f4fcc091f8303a88f14c88379a1cfc

Counts: blocking 1 (Important), Minor 2.

## Are the two findings closed?

- **Finding 1 (absent end keys read as going on): closed.** `endOf` now returns `unreadable` for any end that is neither null nor held, a key absent included (`carried-outings.ts`, `endOf`). Probe on the new code: both end keys absent gives `end: {kind: "unreadable", settled: true}` and `holding.onCharacter` is still read but the closing must skip it. The loop rule (`run.death === null`) is unchanged and matches `paidSkills`.
- **Finding 2 (unknown gear of a lost character unnamed): closed.** `gearOfLost` now returns names and `readOuting` keeps them through `read.lost.slice(1)`. Probe: a lost character with `mainHand: "nosuchitem"` gives `team.lost` with `{name: "nosuchitem", of: "Ola"}`, and the outing gives `{name: "nosuchitem", of: "nieczytelny przedmiot"}`. The `slice(1)` drops only the character's own name; for an unlisted outing the first entry is always that name, because the synthetic archetype is undefined, so the assumption holds.

## Consumers of the new `unreadable` kind

- Nothing outside the test file imports `carried-outings` (`grep` over `src` and `tests`). `closed-outings.ts` does not read this reader's output; its `closeRun` works on the game state, so it cannot see `unreadable` yet. Slice 18 is the consumer, and its rule must be: `end !== null` means no gear returned, and no backpack returned for an ended run (as `closeRun` already does for ended runs).
- Doc wording: the `OutingEnd` comment says "settled as nothing" while the code gives `settled: true`. The value means "no settlement is pending", so no death penalty is applied, which is the intent. Minor, but the comment should say so.

## New defect

### 5. Important — the gear of an unreadable end is dropped with no name

- Place: `carried-outings.ts` `endOf` (`unreadable`), and `holding.onCharacter` / `holding.pile` for that run.
- What is wrong: a run whose end cannot be read gives nothing back, so its gear and pieces are never returned. The fix trades a doubled return for a silent loss, and the loss is not named. Probe: both end keys absent, `mainHand: "nosuchitem"` on the run's own character → `end` unreadable and `onCharacter` gear `null` on the run's side, with no entry in `lost`. The player's gear leaves the game with no line in the notice.
- Why it matters: the naming rule in this slice's spec (what cannot be kept is named in "Przepadło") is the same rule finding 2 enforced. A swallowed loss of gear on a trust-boundary reader is the defect class that blocked finding 2. The gear can be the player's own; a corrupted or crafted document is the only way to reach it, but the player gets no sign.
- Fix options for the author: name the gear and backpack of an unreadable end in `lost` (for example `{name, of: character name}` per item) so the notice says what was not returned; or return it where the closing can tell it was not settled. The first is the smaller change and stays inside this slice's file.
- Contradiction: no (the spec does not settle an unreadable end; it names the unreadable case and says the outing "ends").

## Minor

- **6.** Names of one unknown item appear twice (`team.lost` with `of: "Ola"`, and the outing's `lost` with `of: "nieczytelny przedmiot"`) when a lost character's gear and its run's copy both hold the same unknown id. They are two items, so the count is right, but the notice shows the same name twice with different owners. Cosmetic; the consumer may group them.
- **7.** Comment wording on `OutingEnd` (see above).

## New tests run against the old code (0395db74)

Built the old commit in a detached worktree, with the new test files copied in and `node_modules` linked; ran `node --test` on each file. The worktree was removed afterwards.

| Test | Against 0395db74 |
|---|---|
| `tests/sim/carried-outings.test.mjs`: 20 tests | 17 pass, 3 fail |
| "a run whose end keys are absent gives no gear back, as an end nobody can read" | fails |
| "a run whose end key is of another shape than null gives no gear back when the other key is absent" | fails |
| "the gear of an unknown item of a character the team no longer lists is named as lost" | fails |
| `tests/sim/carried-team.test.mjs`: 22 tests | 21 pass, 1 fail |
| "the gear of an unknown item of a lost character is named as lost, of that character" | fails |

The three new outing tests and the one new team test fail on the old code, so they detect both findings. The test "a run going on with both end keys held as null still gives its gear back" passes on both, which is correct: it protects the going-run return.

## Checks on the fix

- `node scripts/build.mjs` on the head: exit 0 (`.runs/review-17/build-new.txt`).
- Probes on the built head (scratch scripts, removed): the results are quoted in findings 1, 2, 5 and 6.
- Not run: mutation (StrykerJS), per the coordinator. The full suite and the foundation check were not re-run on the fix.

## Working copies

- The old-commit worktree `.runs/review-17/old` was removed with `git worktree remove --force` and `git worktree prune`; its `node_modules` junction was removed with `rmdir` (the target was not touched; checked).
- Scratch probes were removed. Outputs kept: `.runs/review-17/old-outings.txt`, `.runs/review-17/old-team.txt`, `.runs/review-17/build-old.txt`, `.runs/review-17/build-new.txt`.
- No process is left running.

---

# Verdict on the fix 1c988ff1 (range 236d4508..1c988ff1)

FAIL 1c988ff1e5eab5246e2aaf2a6e4fd6eb8f10e85f

Counts: blocking 1 (Important, finding 6), Minor 3 (Minor 1 to 3, below).

## Does it close finding 5?

Yes. `manualRun` now adds `heldNames` to `lost` when `end.kind === "unreadable"`: one name per kind held on the character's gear, in the pile and in the backpack, with `of` the character's team name where the character is listed. Probe-equivalent test "an outing whose end cannot be read names what it held as lost, gear and backpack alike" passes. The gear is still not given back, but it is named, so the loss is no longer silent.

Checks on the new code: `npm test -- tests/sim/carried-outings.test.mjs` exit 0, 21 of 21 pass (`.runs/review-17/t4.txt`). Old-code run of this test not repeated this round.

## New defect checks

- **Listed twice within the outing:** no. `heldNames` uses a `Set`, so a kind held on the gear and in the backpack is named once.
- **Listed twice across outings or against the team's losses:** no in the reader's output. The names are per outing; the team's losses name the team's own gear, which is a separate set of items.
- **Pile or backpack listed while the chest also receives it:** no. For an unreadable end the consumer returns nothing (the `end !== null` rule), so the pile and backpack named here are not also deposited. This holds only if Slice 18 keeps that rule; it is the condition to record.
- **Count:** the names carry no count. A kind held twice is named once, so the notice says "tłuk" where the spec's own example reads "tłuk × 2". This under-reports the number lost. Minor: the lost list has no count field, and the chest-overflow channel is the only one that gives counts.

## Inventory: what the carrying readers deliberately do not give back

The spec makes losses data the reader returns, "so the notice can name each of them" (`spec.md:20`), and the fallback for a gone part is named (`spec.md:356`). Q10 asks the message to say what was lost (`task.md:123`), and the default list names gone characters, maps and discoveries (`task.md:190`). Each item below: named or not, and whether the spec wants it named.

| # | Deliberately not given back | Source | Named in the losses? | Verdict |
|---|---|---|---|---|
| 1 | Practice of a manual run going on | `spec.md:179`, `task.md:35` (Q4 "Przepada wprawa z trwającej wyprawy ręcznej") | No: `readOuting`/`manualRun` read no practice for the run | Finding 6 |
| 2 | Time of a loop since the last save | `task.md:35` (Q4); not read by `carried-outings.ts` | No | Finding 6 |
| 3 | Practice of a loop whose character is lost (or whose number is duplicated, so no character is tied to it) | `spec.md:183`; `loopOf` gives `practice: {}` | No: the character is named by the team reader, its practice is not | Finding 6 |
| 4 | Practice of a loop's run that ended (death pays nothing) | `paidSkills` rule, `spec.md:173` area | No | Minor 2: the game's own rule, not a carry rule; the player loses it at the carry with no word |
| 5 | Gear and backpack of an ended manual run | `spec.md:178` "since the end already gave it" | Not a loss by spec | Not a finding |
| 6 | Lists of stopped loops, report on absence, map of the run and its discoveries | `spec.md:184`, `spec.md:230`, `spec.md:272-274` | No | Not a finding: the spec says "not carried" with no naming, and "Ustawienie domyślne" names gone maps and discoveries only (`task.md:190`) |
| 7 | Running activity, encounter and counters of the run | `spec.md:230`, `carried-outings.ts` does not open them | No | Not a finding for the same reason as 6 |
| 8 | Skill trees emptied because a branch is gone or over tier | `carried-trees.ts:27,43` | Yes: named with character for the notice (D-96) | Named |
| 9 | Programs or elements the game no longer has | `carried-programs.ts:1-3` | Yes: program lost by name; element kept as a gone part with its reason (`task.md:37`) | Named |
| 10 | Copy when it has no unsaved changes | `kept-copy.ts:13` | Not a loss: equal to the program | Not a finding |
| 11 | Unreadable copy | `spec.md:195` | Yes: `Przepadło` under the name it would have had (`carried-outings.ts` `copyOf` / `:340`) | Named |
| 12 | Character with an unknown archetype or unreadable name | `carried-team.ts` `carriedCharacter`; `spec.md:164` | Yes: named | Named |
| 13 | Skill the archetype does not teach, gone skill, practice unreadable | `carried-team.ts:326-359`; `spec.md:164` | Yes: named | Named |
| 14 | Gone item, unreadable piece numbers, gear in a slot the data no longer has (for a listed character) | `carried-team.ts` `carriedGear`, `spec.md:166` | Yes for gone or unreadable items; a good item sent to the pile is not a loss unless the chest refuses it | Named |
| 15 | Unknown item of a lost character's gear | fixed in `236d4508` | Yes after `236d4508` (`gearOfLost` names) | Named |
| 16 | Chest over capacity, or what does not fit in the chest | `closed-outings.ts` `deposited` `lost`; `spec.md:182` | Yes: counts per item (the Slice 18 notice must print them) | Named at the source; Slice 18 must print it |
| 17 | Generation, judging resets, carrying capacity, changed slots that are unreadable: replaced by a default or skipped | `spec.md:164` (generation 1, wear new piece) names the default; `carried-team.ts` `carriedTraits`, `changedSlotsOf`, judging resets | No | Minor 3: `spec.md:164` names the defaults for generation and wear, not for capacity, judging resets or skipped changed slots. The spec's "losses data the reader returns" principle covers a value taken away; a default is a change. Name the value that was taken away, or record why not |
| 18 | Duplicate character number, or unreadable number | `spec.md:164`: "the next free one, and then no choice or outing is tied to it" | No | Part of finding 6 (the outing's practice) |

## Finding 6 — Important: losses of practice are not named

- Place: `carried-outings.ts` `manualRun` (run practice not read), `loopOf` (practice `{}` for a lost character, and the loop's time not read).
- What is wrong: the practice a player loses at the carry (the run's practice going on, the loop's waiting time, the practice of a loop whose character is lost) is dropped with no entry in `lost`. The spec makes losses data the reader returns so the notice can name them (`spec.md:20`); Q10 asks the message to say what was lost (`task.md:123`), and Q4 names these three as losses (`task.md:35`).
- Why it matters: the player gets no sign that work from an unfinished expedition or a loop's waiting time went. The spec's own risk line says "the greatest risk is in the losses not named" (`spec.md:242`).
- Reading: I take "losses" to include practice, since Q4 calls it a loss in the same sentence as the gear that returns. If Mariusz's reading excludes practice from the notice, the finding goes; that is his call and should be recorded as a decision.
- Fix options: add a loss entry per outing that loses practice (`{name: "wprawa z wyprawy", of: character}` style, with the wording settled by Q10), or record in the spec that practice is not named.
- Grade: Important. Contradiction: no (the spec does not say practice is named; it says losses are named).

## Minor

- **Minor 1 — count in the unreadable-end names:** see "New defect checks". Fix: add a count to the lost entries, or print it in the notice from the goods.
- **Minor 2 — practice of a dead run's loop:** not named; the game's own rule. Decide whether the notice says it.
- **Minor 3 — defaults with no name:** capacity, judging resets, skipped changed slots (table row 17).

## Working copies

No working copy was made in this round. `.runs/review-17/t4.txt` is the focused test output. No process is left running.
