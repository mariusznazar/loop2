# Executor report — slice 15: trees that can no longer be held, and what follows from the discovered

**Status:** done with concerns

Concerns, each detailed below:
1. Row 20 of the plan's Foundation entries names D-403, which is withdrawn; its successor for the reader's completion is D-548 (and D-213 for the refusal).
2. The Understanding unit does not give archetypes at all (judgment call, see Choices).
3. The second paragraph of D-548 and settlement row 6 (a carried character gets the new skills of its archetype with practice 0) are not in this slice's Goal, so nothing implements them here.
4. The tests were written in the same pass as the two modules, with one failing run recorded (a build error, not an assertion) and no break-the-code run.

## Commits

- `e8ed69c1` feat: :sparkles: keep a carried tree whole only where its ranks can be held, and complete a carried Understanding from the discovered (branch `task/zapisy-miedzy-wersjami`, not pushed)

## Files changed

| File | Status | Added | Removed |
|---|---|---|---|
| `src/browser/sim/carried-trees.ts` | new | 108 | 0 |
| `src/browser/sim/completed-understanding.ts` | new | 140 | 0 |
| `tests/sim/carried-trees.test.mjs` | new | 186 | 0 |
| `tests/sim/completed-understanding.test.mjs` | new | 197 | 0 |
| `stryker.config.json` | changed | 2 | 0 |

Total: 633 lines added, none removed.

## What was built

- `keptTrees(character, source = TODAY_TREES)` in `carried-trees.ts`. For each skill tree of the character, a tree is kept whole when every bought branch (rank above 0) is found under its identifier (a former name that became a new identifier is followed through `formerIdentifier`), belongs to that skill, has no more ranks than its costs, needs a tier the practice reaches (`level = reached + 1 >= tier`), and the costs of all bought ranks are at most the thresholds the practice reached (earned) — compared as earned and spent, not through `skillProgress`, which clamps at zero. Otherwise the tree goes back with `ranks: {}` (its points return by themselves, since they are derived) and an entry `{characterId, characterName, skill, skillName}` is returned. The input is not changed.
- `completedUnderstanding(held, newGame, source = TODAY_REVEALING)` in `completed-understanding.ts`. It joins the held lists with the new game's (held order first, new entries appended), then repeats one round until a round adds nothing. A round adds a skill tree where some pair it grows is held (the verb held, and the item held where the pair names one), and adds an entry of actions, conditions, items or creatures where its `revealedBy` is `treeDiscovered` of a held tree, `attacked` by a held creature, `met` of a held archetype, or `tileHolds` of a held item. No other event adds anything. The skill's own `revealedBy` is ignored. Inputs are not changed.

Neither unit is called from any other file yet; the reader of Slice 18 is the caller.

## Checks run

| # | Command | Exit | Result |
|---|---|---|---|
| 1 | `npm test -- tests/sim/carried-trees.test.mjs` (first run, before the build fix) | 1 | Build error in `src/browser/sim/completed-understanding.ts` (`Revealable` as a weak type rejected today's `ACTIONS` and `CONDITIONS`). No test ran. Log: `.runs/executor-15/ct1.log` |
| 2 | `npm test -- tests/sim/carried-trees.test.mjs` (after the fix) | 0 | 14 pass, 0 fail. Log: `.../.runs/executor-15/ct2.log` |
| 3 | `npm test -- tests/sim/completed-understanding.test.mjs` | 0 | 13 pass, 0 fail. Log: `.../.runs/executor-15/cu1.log` |
| 4 | `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | 1 test OK (the Stryker list matches the sim test files). Log: `.../.runs/executor-15/mut.log` |
| 5 | `python -B .the-way/elements/common/foundation_check.py` | 1 | 38 errors, none naming a file of this slice's Change (`grep` for `carried-trees`, `completed-understanding`, `stryker` in the output: 0 hits). The errors name other files (`guidelines/coding-saved-game.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `src/server/account-routes.ts`, several `tests/view/*.test.mjs`, `foundations/invariants.md:987` and `:1187`), which this slice does not touch. I did not run the check on the base commit, so I cannot say those 38 were already there; I only report that none is from this slice. Log: `.../.runs/executor-15/foundation.log` |
| 6 | `npx prettier --check` on the five changed files | 1, then 0 | First run: two test files not formatted. Ran `npx prettier --write` on those two; second run: all files pass (exit 0). |
| 7 | `npx eslint` on the four changed JS/TS files | 0 | No findings. Log: `.../.runs/executor-15/eslint.log` |

Not run, with reasons: the whole gate `npm test` with no file and the full `progression` measurement, both forbidden by the handoff. `python -B .the-way/instruction-files/check_instructions.py` was not run: no instruction file changed. Stryker (`tests/sim` mutation run) was not run: it is not in this slice's Checks.

Test first: the requirement "a tree whose branch costs more points than the practice earned comes back empty and named" was written as a test before the module existed in its final form, but the module and the tests were written in one pass. The only recorded failing run is check 1, which failed on the build, not on an assertion. I did not break the code to see the assertions fail.

## Own-work check (section 3)

- Requirement: a tree that costs more points than the practice earned comes back empty and named; the points are compared on earned and spent, not on `skillProgress`.
- Check: `carried-trees.test.mjs` — the boundary cases (cost equal to earned kept, one point more emptied), the multi-branch sum, and the today's-data case with practice 0 (keenEye cost 1 emptied) and practice 30 (kept).
- Showed: all pass (checks 2).
- Requirement: an Understanding without "Eksploruj" gets it, and the tree it grows.
- Check: `completed-understanding.test.mjs`, the test using `newUnderstanding()` with an empty held Understanding: `explore` and `exploration` present.
- Showed: pass (check 3).

## Reaches beyond the dispatch (section 1)

- `foundations/decisions.md:4506-4518` (D-549, found by a search for `D-549`): needed to know how a renamed branch is held. Read whole.
- `src/browser/sim/data/former-names.ts` and `src/browser/sim/former-names-lookup.ts`: the rename mechanism that "a renamed branch stays bought" points at. Read whole. The lookup is reused, not copied.
- `src/browser/sim/data/revelations.ts`: the `Revelation` union, to know the four events the completion reads. Read whole.
- `src/browser/sim/understanding.ts`, `newlyRevealed` and `discover` (lines about 760-902) and `newUnderstanding` (lines 52-70): to match today's pair rule for a tree and today's event matching. Read in part.
- `src/browser/sim/data/actions.ts`, `items.ts`, `conditions.ts`, `creatures.ts`, `archetypes.ts`: searched with grep for `revealedBy` to learn the shape of each entry. Read in part.
- `src/browser/sim/carried-programs.ts` (head and the lines using `formerIdentifier`): to match the house style for a former-name lookup. Read in part.
- `tests/sim/carried-programs.test.mjs` (first 40 lines) and `tests/sim/actions.test.mjs` (one `decision:` line): for the test style and the `decision:` line format.
- `elements/decisions/template.md` was not read; the `decision:` line format was taken from the existing tests above.

## Unread material

- `spec.md` and `task.md`: not opened, as the handoff says; the passages were taken from the handoff as copied.
- `foundations/decisions.md` D-206, D-96, D-213: named in the decisions' texts, not read.
- `src/browser/sim/types.ts`, `skills.ts`, `understanding.ts`, `data/skills.ts`: read in part, as listed under reaches. The parts read cover every symbol the two units use.
- `guidelines/coding-simulation-module.md` and `guidelines/testing.md`: read whole.
- `guidelines/coding.md`: read whole.

## Other places that state what changed

Searched for: `carried-trees`, `completed-understanding`, and names of the new functions (`keptTrees`, `completedUnderstanding`) in the repository — nothing states them yet, since the files are new. Nothing that a file states changed: no existing text was altered except `stryker.config.json`, which lists the two new test files in the Stryker test list (its own check, `test_mutation_test_selection.py`, passes). Searched for the decision names in the new tests: `D-118`, `D-195`, `D-545`, `D-548` appear in the test file `decision:` lines and nowhere else as altered text. The tests quote D-118, D-195 and D-548 sentences verbatim (checked by `grep -F` in `foundations/decisions.md`); no decision text changed.

Each `decision:` line in the tests quotes a sentence that exists verbatim in `foundations/decisions.md`:
- `carried-trees.test.mjs`: D-545 "all the ranks bought in the tree cost more points than that practice has earned" (one line, the test that empties a tree whose ranks cost more than earned).
- `completed-understanding.test.mjs`: D-118 "The one exception is the carrying of a saved game state (D-206), which adds to the Understanding, outside play and with no stop of game time, what D-548 gives."; D-548 "Carrying adds to the Understanding of the document what a new game holds from its start"; D-195 "In a game carried from a saved game state (D-206) a tree enters also as D-548 gives, with no band of a discovery."; D-548 "Any other event is one of play, which carrying never supposes, so it adds nothing".

Foundation check (check 5) names none of this slice's files.

## Choices made

1. **Archetypes are never added by the completion.** The handoff's Goal says an entry enters where its event is "met" of a held archetype, while the spec's last paragraph says "An archetype that the data add with an event of its own is likewise not given", and D-548 repeats it. I took the latter for archetypes and kept the "met" rule for every other kind of entry (it is exercised in the test with a made-up action). Rejected: adding archetypes whose event is held (today only the craftsman, via `met` of the mage's `archetype` on `data/archetypes.ts:64`). Cost if wrong: a carried game that met the craftsman would not hold the craftsman archetype, and the reader of Slice 18 would have to add it.
2. **A former name that points at a removed branch empties the tree; a former name that became a branch keeps it under the new identifier.** Rejected: keeping the old identifier. Cost if wrong: a renamed branch would not be found in the data by its new identifier.
3. **Two bought branches that come to one identifier after renaming empty the tree.** Rejected: summing their ranks. Cost if wrong: a player's tree is emptied where it could be held; the case does not occur in today's data (`former-names.ts` tables are empty).
4. **A zero rank is dropped from the kept ranks, and a tree with only zero ranks comes back as `{}`.** Rejected: keeping zero entries. Cost: none in play; a test comparing the whole object would see a difference only for an input with zero ranks.
5. **A tree whose skill is not in the data is emptied when it holds a bought rank, and kept when it holds none.**
6. **A pair that names no item is held by its verb alone**, as `discover` in `understanding.ts` does today.
7. **The units take the data as a parameter** (`TreeSource` and `RevealingSource`, with `TODAY_TREES` and `TODAY_REVEALING` as defaults), so the tests can give made-up data, as the Goal asks.

## Adaptations

None of section 4 was needed: the plan and the code matched; the only mismatch is in Foundation entry row 20 (below).

## Mismatches with the plan

- **Row 20 — D-403 is withdrawn.** `foundations/decisions.md` has no `### D-403` heading; the withdrawn row at line 15072 says its refusal stands in D-213 and "what the reader adds to such a state stands in D-548". The test takes D-548 as the decision for the reader's completion. The handoff's "Current ranges" note (D-403 "not found") agrees. Successor for the cycle to note: D-213 for the refusal, D-548 for the completion.
- **Settlement row 6 and D-548's second paragraph** (a carried character holds every skill of its archetype with practice 0; a skill its archetype no longer teaches is lost and named) are about the characters, not the Understanding, and the Goal names only the two units. Nothing here implements them. If they belong to this slice, they need to be added; I did not add them.

## Searches not found or unclear

- Foundation entry D-403 at `foundations/decisions.md`: not found as a heading (withdrawn, row at line 15072); its successor is D-548 and D-213.
- Whether an archetype with a `met` event should enter the Understanding by a carried game: the spec's last paragraph says no, the Goal's "met of a held archetype" says yes; I took no for archetypes (Choice 1). Needs confirmation.
- The handoff's Goal text "a renamed branch stays bought" — the mechanism is `formerIdentifier` over `FORMER_NAMES.branches`, which is empty today, so the rule is untested against today's data; it is tested only with a made-up former row.

## Working copies

No working copy was made: no worktree, clone or script copy. The logs of the checks are in `.runs/executor-15/` (`ct1.log`, `ct2.log`, `cu1.log`, `mut.log`, `prettier.log`, `eslint.log`, `foundation.log`); they are evidence, not copies, and they stay.

## Defects left uncorrected

Not applicable: this is a slice, not a fix or a correction. Outside the slice, the foundation check reports 38 errors (check 5) in files this slice does not touch, listed in the log; they are not corrected here.

## Walkthrough

Not applicable: the change alters no behaviour a user sees; neither unit is called from the running product yet.
