PASS cc71bc48

Review of the whole change `6f6a61a5..cc71bc48` (HEAD cc71bc48de51338112ff6cc26265b90284f55776). I made none of it.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **Four behaviours of the new code are held by no test** (found by the mutation run). The code is right in each; the fix is an assertion.
   - 1a. `src/browser/sim/branch-actions.ts:107`, `if (piece.wear > half)` in `greatRenewed`. D-773: "a piece that has borne half or less stays as it is". With the condition replaced by `true`, a shield worn by 2 of 20 beside a weapon worn over half would come out worn by 10, so the spell would damage it. `tests/sim/great-renewal.test.mjs:138` uses only pieces worn exactly to their half (7 of 15, 10 of 20), so it passes with the fault. Adding `after(weapon("spear", 15, 12), shield(20, 2))` → `[7, 2]` catches it. This is the one worth adding first.
   - 1b. `src/browser/sim/run.ts:512`, `left.natureEnergy < cost` in `summonedHere`. With `<=`, a landing with exactly the price left brings nothing. The refusal at exactly 35 is tested, the landing is not.
   - 1c. `src/browser/sim/understanding.ts:510`, `action.kind === "summon"`. Without it, a rule „Przywołaj” naming a food not yet discovered gives the reason „jeszcze nieodkryte: Przywołaj” and not the name of the food (D-310). The same mutation for „Wyczuj” is caught.
   - 1d. `src/browser/sim/run.ts:512` and `:520`, `events: []`. A landing of „Przywołaj” that also returned an event would pass. Low value.
   - Evidence: the list `reports/review-whole-survivors.txt`. 1a, 1b and 1c were also applied by hand to a compiled copy: 81, 55 and 195 wider tests still passed. 1d was not re-run by hand. Within the task.
2. **Sentences "which no test holds yet" in *Verification* that the later slices made untrue.** Slices 4 to 25 added the tests. The entries that gained such a sentence in this change include D-58, D-68, D-71, D-120, D-141, D-150, D-367, D-376, D-380, D-450, D-479 and D-496. *Verification* of D-773, D-774, D-775 and of the other changed entries needs the same look. The binding text agrees with the code. Within the task, and planned for the return step; it must be done before the merge, since a reader would otherwise take tested behaviour for untested. Carried from reviews 4, 5, 7 and 9.
3. `src/browser/sim/branch-actions.ts:1-3`: the header comment says what the file imports and omits `hex.js`. Carried from review 4. Within the task.
4. Two last assertions compare `false` with `false`. `tests/sim/paw-kick.test.mjs`, the last case, says "closed with its tree on Martwa strefa", but that map suppresses only the spell trees. `tests/sim/throw.test.mjs`, the last assertion, is of the same kind. The name of the first says what it does not show. Carried from reviews 7 and 8. Within the task.
5. Comments that name only the blow though the throw now reads the same data: `src/browser/sim/data/items.ts:39`, `src/browser/sim/data/resources.ts:11`, and the comment of `refillWords` in `src/browser/view/combat-line.ts:42`, which says "for a strike". Carried from reviews 8 and 8b. Within the task.
6. `tests/sim/attack-possible.test.mjs:85-96` replaces the attackers of a map in the shared `MAPS` and restores them in `finally`. Other tests of the repository do the same. Carried from review 9. Within the task.
7. `tests/sim/saved-game-fixture.mjs`: the last combat of the full fixture is a record the game cannot make (health 100 against 88, practice without the kick, a club still in hand after its throw). The reader takes it, so the test holds the shape and not a real fight. My probe loaded back real saves of runs with kicks and throws in them. Carried from review 23. Within the task.
8. `tests/sim/spells-data.test.mjs` quotes only the first paragraph of the changed D-290. Carried from review 13b. Within the task.
9. `tests/view/discovery-band.test.mjs` has no case for the band that names „Napaść możliwa za mniej niż” (Slice 22). The band reads the label from the data. Within the task.
10. Some comments are badly re-wrapped or restate the code (`guidelines/coding.md`, *Comments*): the changed comments in `src/browser/sim/body.ts`, `combat-spells.ts`, `combat.ts` (`afterBlow`), `run.ts` (`minuteBeforePick`) and `understanding.ts` (`outsideReason`). Style only. Within the task.

Findings of the slice reviews that are now closed:
- the repeated reason sentence of Slice 6 (now `unknownPlace`);
- the pick of „Przywołaj” (Slice 16);
- the missing instrumental and paragraph (10ee2f0e);
- the bound of the meal's minutes (4d7bf35d);
- the reds of `spells-data` (113c3891);
- the description of the condition (9b55126f);
- the formatting of `discovery.test.mjs` (Slice 24).

### Slices without a review of their own

I judged the foundation entries and Slices 1, 3, 10, 12, 14 to 22, 24 and 25 from their diffs, reports and walks. None gives a blocking finding.

Left requirements whose walk an executor took over (WAY-406):
- Slice 4: the refusals for a lit campfire and a full backpack are left to unit tests, with the reason given.
- Slice 14: not seen in the browser are the mage's position at „Wielka odnowa” and „Przywołaj”, a fight, and the dust on the phone. The first is held by a unit test.
- Slice 15: a map that does not cool and the cap of 70 % are left to unit tests.
- Slice 16: walked in both layouts.
- „Wielka odnowa” being carried out was, as far as the reports I read show, never seen in a browser. Unit tests and my probe (11 landings) hold its effect.
- Some new cases of Slices 18, 20 and 24 were not witnessed red.

## For the orchestrator (no findings)

- **`origin/main` has moved (7f8cd661) and does not merge cleanly.** `git merge-tree` gives conflicts in `foundations/decisions.md`, `src/browser/view/body-row.ts` and `src/browser/view/scene-actions.ts`. `main` now also holds a table of the movement and held thing of each action outside a fight (`src/browser/sim/data/movements-doings.ts`, D-710 and following), which has no rows for „Rozbierz”, „Wielka odnowa” and „Przywołaj”. The merge needs written work there, not only resolved lines, and those files need a review after it. The skill `loop2-scene-art` applies.
- The saved game on `origin/main` is still at version 29, so version 30 is right today.
- The description of the request must carry the texts of point 9 of the task. The full `progression` measurement awaits the human's signal and is required before the merge.
- With clothing already at the cap of 70 %, the sentence of the meal still says 50 % slower. D-450 and the task allow it.

## Declined to judge

- `finishMinute` reads the first attacker while the condition reads all of them: outside the task; every map has at most one attacker, so they agree today.
- `balance/character.mjs` buys only branches that open actions: the task settles that the measurement does not see the passive branches.
- The balance of the new numbers (three times the damage, 35 energy, 50 % for 60 minutes): the human accepted them and is asked to play them.
- Fit with the movements and landscapes merged to `main` after the base: outside the range, named above.
- Mutants that survived on lines this change did not touch: outside the task; they lay in the ranges I mutated.

## Checks

| Check | Result |
|---|---|
| `npm run build`; `npm run typecheck` | exit 0; exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `npx prettier --check` and `npx eslint` on the changed files | exit 0 each |
| `node --test --test-concurrency=2` on every changed test file, `tests/sim/{body,combat,combat-effects,run}.test.mjs` and `tests/balance/*.test.mjs`, through the queue | exit 0, 1329 pass, 0 fail, 9 min 15 s |
| `python -B tests/quality/test_function_and_file_size.py`, through the queue | exit 0 |
| `python -B tests/quality/test_mutation_test_selection.py`, through the queue | exit 0 |
| StrykerJS on `branch-actions.ts` and `attack-cooldown.ts` whole and the changed ranges of 13 other simulation files, 36 test files, concurrency 2 | exit 0, 824 mutants, 86.77 %, about 9 min; 25 survivors on changed lines |
| StrykerJS again on the main survivors with the repository's whole test list | **exit 1**: the initial test run passed the tool's limit of 5 minutes; no result. Replaced by mutations by hand in a compiled copy |
| Mutations by hand (5) against wider sets of tests | 1 caught („Wyczuj”), 4 survived |
| Probe `reports/review-whole-probe.mjs` | 5 maps × 6 seeds × 600 minutes with every new action: 1025 saves loaded back equal, minute by minute equal to split spans; a variant beginning at a burning campfire: 1214 saves, the meal active |

The ranges of the mutation run were chosen by me and approximate whole functions.

To run the probe, put it in a directory directly under `.runs/` of the built worktree.

### Survivors of the mutation run on changed lines

- **Real gaps:** `branch-actions.ts:107` (to `true`), `run.ts:512` (`<=`, and its events), `run.ts:520`, `understanding.ts:510` (two mutants). See Minor 1.
- **Caught by a test outside the 36 files:** `understanding.ts:509`, the condition replaced by `false`, checked by hand. Its string twin has the same effect; I did not run it.
- **Equivalent, by reading:**
  - `branch-actions.ts:107` (`>=`);
  - `combat-spells.ts:170`: an undefined field;
  - `combat.ts:350` (two): the last branch only throws for a strike without a weapon, which the choice of a rule excludes;
  - `attack-cooldown.ts:17`: a finished or missing result only, since a fight in progress returns before it;
  - `attack-cooldown.ts:35`: the invented attacker has no cooldown, so the comparison is false;
  - `understanding.ts:553` (two), `:556` and `:568`: their difference needs a gone part, or a suppressed condition opened by a branch; the caller settles the first and no map gives the second. `:556` also survived the check by hand.
- **Not worth fixing:** `branch-actions.ts:69`: only shields fit the second hand. `program.ts:802` and `:926` (three): guards for actions without a weapon, which leave the loop above or name no item. `skills.ts:241` and `:252`: the kind of the effect is told apart by the field compared next to it.

### Not run

- `npm test` and any run of the whole gate: forbidden by the handoff; CI is the gate.
- The full `progression` measurement: waits for the human's signal.
- `tests/browser`, and a walk of my own in the browser: I relied on the executors' walks.
- All test files of `tests/sim` and `tests/view`: Slice 25's executor ran them (6149 tests, one red, then repaired); I ran the subset above.

No check of mine ran longer than 15 minutes.

## Changed invariant tests

- `tests/sim/saved-game.test.mjs` (`save-version`): version 30, a document of 29 refused as another version, and the case of a rank in a tree the Understanding lacks moved from „Jedzenie” to „Krzesanie ognia”, since the fixture now knows „Jedzenie”. It still refuses for its own reason.
- `tests/sim/carried-versions.test.mjs`, `saved-game-spells.test.mjs`, `saved-game-pieces.test.mjs` and `carried-fields.test.mjs` (`save-version`, `saved-game-reader`): brought to version 30 and the carried document of 29.
- `tests/sim/program-closed-lists.test.mjs`, `tests/view/icon-credits.test.mjs` and `tests/view/icons.test.mjs`: closed lists extended.
- Other changed files that also hold tests of invariants: `discovery`, `encounters`, `former-names`, `skills` (`tests/sim`) and `scene-picture` (`tests/view`).

I found no invariant weakened.

## Reaches beyond the dispatch

- `balance/character.mjs` and `balance/engine.mjs`: to see what the measurement buys.
- `git fetch origin main`, then reading `origin/main` and `git merge-tree`: to see what the merge meets. The fetch updated the remote ref; `git merge-tree --write-tree` wrote objects to the shared store and changed no branch or file.

## Working copies

- `.runs/review-whole` (logs, settings of the mutation runs, probes, a compiled copy for the mutations by hand): removed.
- `.stryker-tmp` (made by the tool): removed.
- Kept beside this report: `review-whole-probe.mjs` and `review-whole-survivors.txt`.

## Unread material

Decisions read whole: 18 (D-58, D-71, D-120, D-121, D-140, D-195, D-196, D-290, D-318, D-367, D-380, D-450, D-770 to D-775). D-376 was read in part, its end possibly cut.

- Decisions the change alters that I read only by their index text and diff: D-25, D-68, D-119, D-141, D-143, D-144, D-145, D-147, D-150, D-289, D-300, D-306, D-309, D-310, D-363, D-365, D-379, D-443, D-451, D-479, D-480, D-481, D-495, D-496.
- The index itself: 103 decisions by their decision text and 375 by heading, the last headings after about D-521 cut.
- Guidelines not read whole: `guidelines/styleguide-browser-view.md` (headings, the start of the roles, and the sections on the program editor, Postać, Programy, Wiedza and the screen of a map run, its end cut); `guidelines/coding-browser-module.md` (the end of its last example).
- `foundations/glossary.md` not read (the change does not touch it); `foundations/part_map.md` read in part.
- Of the change: the body of `tests/sim/carried-documents.mjs` and the last part of the diff of `tests/sim/saved-game.test.mjs` not read whole.
- Of the cycle: `plan.md` read whole for the foundation table and Slices 1 to 8, the rest skimmed; the report of executor 21 only at its start; of the slice reviews, the sections of findings.

## Searches not found or unclear

- No record found of „Wielka odnowa” being carried out in a browser.
- `guidelines/testing.md` gives a command for the mutation run that takes the whole list of test files. Its initial run exceeded the tool's limit of 5 minutes on this computer while other cycles were working. I did not find whether that also happens on an idle one.
