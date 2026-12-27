# Report — executor of slice 9

## Status

done with concerns. The concerns: 22 tests, view tests but one, fail on the slice's base too (listed below), four of them in two files that no slice I was given announces (`action-coverage`, `program-editor`); four foundation entries now say less than the tests do; `program-closed-lists` lays ore on Las in the test, since no map holds ore before slice 20.

## Commits

- `49d1288d` feat: :sparkles: add the skill of extraction and its tree
- `d8b0c70b` test: :white_check_mark: count the tree of extraction among the skills and their units

## Files changed (added / removed)

- `guidelines/coding-content-data.md` 1/0
- `src/browser/sim/data/actions.ts` 1/1
- `src/browser/sim/data/archetypes.ts` 2/0
- `src/browser/sim/data/branch-effects.ts` 8/0
- `src/browser/sim/data/branches-of-extraction.ts` 57/0 (new)
- `src/browser/sim/data/skills.ts` 8/0
- `tests/sim/archetypes.test.mjs` 3/2
- `tests/sim/data.test.mjs` 91/6
- `tests/sim/former-names.test.mjs` 8/0
- `tests/sim/tiers.test.mjs` 24/0
- Outside the *Change*: `tests/sim/program-closed-lists.test.mjs` 18/2, `tests/sim/skills.test.mjs` 8/7, `tests/sim/spells-data.test.mjs` 5/3

`tests/sim/saved-game-fixture.mjs` stands in the *Change* and needed nothing. No new test file, so `stryker.config.json` is unchanged.

## Checks

Failing runs written first (before the code):
- `npm test -- tests/sim/data.test.mjs` exit 1: the two new tests of the tree (thresholds, prices, tiers, effects; previews) and the assertions on skills, groups of trees, count 22 and revealing rows.
- `npm test -- tests/sim/tiers.test.mjs` exit 1: the order of the tiers and the new purchase test.

Base of the slice (`2d1ef4c1`), before any edit: `data` exit 1 (5 failures), `former-names` exit 1 (1), `program-closed-lists` exit 1 (1), `tiers`, `archetypes`, `tree-entry` exit 0.

After the change:
- `npm test -- tests/sim/data.test.mjs`, `tiers`, `archetypes`, `former-names`, `tree-entry`, `program-closed-lists`, `skills`, `spells-data`: exit 0 (the last two ran after their fix, the other six again after the last commit).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors. One `listed:` line on `trip-plan-progress` (`foundations/invariants.md:1027`), which this slice did not touch (an earlier commit of the branch changed the sentence).
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `npx eslint` on the changed files of the first commit and on `skills.test.mjs`, `spells-data.test.mjs`: exit 0. Prettier check passed.
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py` through `heavy.py`: OK, 2 tests.
- A first try to run the ESLint size configuration by hand (`npx eslint -c tests/quality/eslint-size-rules.mjs`) exited 2 ("No files matching the pattern"); that file is not a configuration run that way, and the size test above is the check.
- `tests/sim`, `tests/view` and `tests/balance` together through `heavy.py` (`node --test --test-concurrency=2`), on `49d1288d`: 7412 tests, 25 failures. Three were this slice's (`skills.test.mjs` 1, `spells-data.test.mjs` 2), fixed in `d8b0c70b`. The other 22 fail on the base too (run of the nine files in a base worktree: 250 pass, 22 fail, the same test names). The whole batch was not run again after `d8b0c70b`, which changes two test files only.

Not run: the full gate, the other `tests/quality` tests, the invariant tests in Python (the handoff and the method leave them to the cycle). No balance measurement: no map lays ore, and the slice adds a curve and branches of a tree no reference program uses; the rule of `AGENTS.md` on a change of curves and prices asks for one `progression` measurement before the merge, which this slice did not make.

### Failures that stand on the base too

- Announced by slice 8: `doing-movements` (1, until 17), `icons` (13, until 21), `rule-pick-view` (2) and `rule-picks` (1, until 19); `discovery` „the first gathered stone reveals exactly its row” (1; slice 6 announced it until slice 12).
- Not announced by any passage I was given: `tests/view/action-coverage.test.mjs` (1: „the action chip on stick has no movement”, it looks like slice 17's work, a guess) and `tests/view/program-editor.test.mjs` (3: the lists of actions lack `chip`, `split`, „Odłup”, „Rozłup”, and „Ruda” greyed). The orchestrator may want a slice named for these four.
- `tests/view/character-skills.test.mjs` and `knowledge-trees.test.mjs`, announced as possibly breaking until slice 19, do not break.

## Own-work check

Requirement most likely unmet: the words of the next rank on the screen („teraz 70 % → po kupnie 75 %”, 15 min → 13 min, 10 użyć → 8 użyć, 1 szt. → 2 szt., „Rozłupanie” the price alone), since the slice tests only the data. A probe script called `branchCard` of the built view at ranks 0 to 2: each string came out as required, „Rozłupanie” with value null and price 2, tiers 1, 1, 3, 4, 6. The same probe called `discover` for an explored tile holding ore: `chip` and `split` and the tree `extraction` enter in one minute, and `split` without the branch is not available. (The probe first failed on its own made-up input three times, then ran.)

## Walk

No walk. The slice changes nothing a user sees today: the tree enters only with revealed ore, which no map lays before slice 20. The walk of the screens of the tree (task, To do, item 4) is left to slices 19 and 20, as the *Goal* says.

## Choices (way rejected, cost if wrong)

- Identifiers `sureBlow`, `quickBlow`, `lightHand`, `splitting`, `richVein`; effect kinds `extractionChance` (amount 0.05), `extractionUses` (2, uses taken less), `extractionAmount` (1). Slice 11 reads these. Rejected: reusing `gatherChance` and `gatherAmount`, which would let gathering branches and extraction act on each other. Renaming costs little before a save holds a rank.
- „Szybki cios” is the existing `duration` effect on `chip` and `split`.
- Order: the skill after „Krzesanie ognia” and before the spell trees; its branches after those of fire-striking. Rejected: before the trees of making. Cost: moving two lines and a test.
- Descriptions in the data are mine (the task gives none): „Większa szansa odłupania”, „Krótsze odłupywanie i rozłupywanie”, „Odłupywanie mniej zużywa kilof”, „Więcej sztuk naraz, a kilof przy tym pęka”, „Więcej sztuk przy udanym odłupaniu”. The human may want other words.
- The preview bases (70, 15, 10, 1) are written out as at the other branches, not read from the item of ore. Cost: a change of the numbers of the ore leaves the preview stale.

## Adaptations

- `program-closed-lists.test.mjs` (invariant `program-closed-lists`, a changed invariant test): not in the *Change*, but in the *Checks* and announced by slice 8 as left failing until slice 9. `chip` and `split` stand in `ACTION_KINDS` and in the valid program with the ore. A program naming ore is refused while no map lays it (`resourceTargets` keeps resources that lie on some map), so the test adds ore to Las at module level. Rejected: leaving both out of the valid program, which would leave their acceptance unchecked. Seen failing on the base (exit 1) and passing now.
- Slice 11's test that `program-check.ts` accepts ore will meet the same need to lay ore on a map (`tests/sim/laid-map.mjs`).
- `skills.test.mjs` (the craftsman's trees are now five) and `spells-data.test.mjs` (22 skills, 18 units that inflect): not in the *Change*; they passed on the base and failed after the change, and both check behaviour the task changes.

## Other places that state what changed

Searched: „twenty-one”, „twenty-two”, „twelve/thirteen skills|predispositions”, „four trees/skills of the craftsman”, „No (invariant and no) test checks … Wydobycie”, `branches-of-making`, „the price alone for”, lists of the craftsman's predispositions.

Changed: the header and test name of `tests/sim/archetypes.test.mjs` (thirteen), comments and counts in `skills.test.mjs`, `spells-data.test.mjs`, the table of `guidelines/coding-content-data.md`, the header of `program-closed-lists.test.mjs`.

Named only, outside my *Change* (foundation entries):
- `foundations/decisions.md:8911` D-495 *Verification*: „No invariant and no test checks where the thresholds stand, those of „Wydobycie””: `data.test.mjs` now checks those of „Wydobycie”.
- `foundations/decisions.md:8932` D-496 *Verification*: „No invariant and no test checks the tiers of the branches of „Wydobycie””: `tiers.test.mjs` and `data.test.mjs` check them now.
- `foundations/decisions.md:9155` D-954 *Verification*: „No invariant and no test checks the branches of „Wydobycie” with their effects and prices”: `data.test.mjs` checks effects and prices; what „Rozłup” asks, brings and breaks stays unchecked.
- D-479 *Verification* (`foundations/decisions.md`, about 8798): „No invariant and no test checks what … extraction grow”: `data.test.mjs` now lists `chip` and `split` as grown by „Wydobycie”.
- `foundations/decisions.md:8631-8633` D-199 *Verification*: the list of branches that show the price alone does not name „Rozłupanie”.

`tests/sim/data.test.mjs` `decision:` lines of the new tests quote D-495, D-496 and D-954; the foundation check passes.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/walkthrough.md`: the method asks it where a slice leaves a walk to a later one.
- `understanding.ts` `discover`/`newlyRevealed`, `revealing-events.ts`, `character-skills.ts` `branchCard`, `program-check.ts`, `action-targets.ts` `resourceTargets`: how the tree enters, how the preview is worded, why ore was refused.
- `plan.md` slices 8, 11 and 12 (*Goal*): whether the failing tests were announced.
- `skills.test.mjs`, `spells-data.test.mjs`: the failures this slice caused.

## Working copies

- A base worktree at `.runs/executor-9/base`, built with the `tsc` of the task worktree (no `node_modules` installed in it): removed with `git worktree remove --force` and `git worktree prune`.
- The directory `.runs/executor-9/` (logs and the probe script): removed.
- Nothing left.

The probe was: `branchCard({skills:{extraction:{practice:170,ranks:{[id]:rank}}}}, id)` for the five branches, and `discover(emptyUnderstanding, before, after, [tileRevealed, activityFinished explore])` on a tile with `stock:{ore:3}`.

## Unread material

- `guidelines/testing.md`: read after the code, not before it (the first read was cut to a preview); its lines from `## Rules` through the end were then read save the Trust boundaries table past `src/server/`; nothing changed because of it.
- Test files of my *Read* (`tree-entry`, `program-closed-lists`, the `data.test.mjs` ranges): read in part, the passages named and those around my edits; `tree-entry.test.mjs` its first 80 lines.
- `.runs/task-cycles/wydobycie-rzemieslnika/task.md`: lines 50-66, as the section names. The spec was not read; the section names no passage of it.

## Searches not found or unclear

- The handoff gives D-199 at 8600-8668; the entry read whole. Nothing else unfound.
