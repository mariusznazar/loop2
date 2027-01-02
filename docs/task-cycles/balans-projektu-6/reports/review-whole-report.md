PASS bc6e438cc77ccfdc9e223ed2425c42df102126ea

# Review of the whole change — balans-projektu-6

Range: the task's own change `git diff fceb1d1d4..bc6e438cc` (15 files, +516 −184). HEAD confirmed, worktree clean.
The two merges of `origin/main` were read only for whether the two sides hold together.

## Critical

none

## Important

none within the task. One finding outside it is under "Out of scope".

## Minor

1. **`src/browser/sim/data/map-rows-furnace.ts:81` — a comment the change made false.** Within the task; slice 3,
   commit b2799b715. The comment of „Zbocze — kuźnia pod granią” says „The wolves come as often as on Las — wilczy trop”.
   Both stood at 0.05 a minute and 40 minutes of quiet. The change put Las — wilczy trop at 0.172
   (`map-rows-orders.ts:197`) and left the forge at 0.05 (`map-rows-furnace.ts:102`), which is right, since the forge is
   not one of the four maps. The sentence is now untrue, and a reader who trusts it may set the forge to 0.172 to
   restore the equality. The executor searched by the old numbers together with the names of the four maps and did not
   name this place. Fix: say what is true of the forge alone, that wolves come often there because the breastplate
   takes their hides.
2. **Comments left unwrapped or hard to read.** Within the task; slice 2, commit b1f23b1d5, and slice 1, commit
   0c71a964d. `balance/cli.mjs:777` holds one comment line of over 170 characters, and `balance/progression.mjs:20` one
   of over 120, where the blocks around them wrap at about 105; Prettier does not wrap comments, so no check says so.
   `balance/progression.mjs:382-384` reads „on every map it is opened for … : every map of a full measurement, or of one
   narrowed to maps those alone”, which a reader has to take apart to learn that a narrowed measurement opens this
   counting for the named maps only.

## Out of scope

1. **Important in weight, beyond the task: on „Zbocze — chata” the soup alone is enough, against D-1350.**
   Comes from no slice. D-1350 binds: „Berries are so few there that one dish does not keep the three of them fed, and a
   program has to cook two”, and its `violates` names „berries so many that the soup alone feeds the residents”.
   I took the program `slopeHutTwoDishes`, removed the cooking and the feeding of „grzyby z jagodami” and the condition
   on them, and raised the store of soups before the walk from 4. The cook still eats raw mushrooms himself. Map runs solved:

   | Start and seeds | Two dishes | Soup alone, store of 7 |
   |---|---|---|
   | after the change, own character, 1-500 | 259 | 249 |
   | after the change, own character, 501-1000 | 285 | 265 |
   | after the change, opener's character, 1-500 | 98 | 83 |
   | before the change (old program and its start), own character, 1-500 | 148 | 137 |

   The control agrees with the printed tables: 259 = 51.8 %, 98 = 19.6 %, 148 = 29.6 %. With a store of 4 the soup alone
   solves nothing, which is why the fault does not show when only the second dish is taken out.
   The change did not cause it: the map is unchanged and the gap was as small before. It also leaves the results of the task standing,
   since two dishes remain the better program, so the best shares of the hut and of the wreck are the same.
   It matters because the map teaches that two dishes are needed and its data (`map-rows-cook.ts:41`), the comment of the
   program rewritten in slice 3 („has too few berries for soups alone”) and the decision all say so. The report of
   slice 3 says the comparison of D-1350 „did not become due” because the berries did not change; that follows the plan,
   and it is how the fault stayed unseen. Recommended: tell the human in the request and make it a task of its own
   (fewer berries on the hut, or D-1350 reworded); changing the berries here would ask for new measurements.
   Probes: `reports/review-whole-probes/soup-more.mjs` and `soup-base.mjs`, commands under "Checks".
2. **Minor, older than the change.** `src/browser/sim/data/maps.ts:734` says attacks come more often on Martwa strefa
   „than on any other map”. It was false already, since Las — naganka has 0.1 a minute and 20 minutes of quiet.
   Las — wilczy trop now passes it too.
3. **Minor, older than the change.** The balance skill, paragraph on the cook, gives for Las — rozstaje 29 % against 68 %;
   the final measurement gives 38.4 % against 68.2 %. Named by the executor of slice 5; the verdict it states holds.

## Against the task

| Point | Result |
|---|---|
| 1, no exception by the cook's name | Met. `COOK` is gone; `gives` reads `ownMapsFeedNoOther`, set on the cook alone. The cases of D-982 give the same answers as the old condition for the three archetypes. |
| 2, full measurement in groups | Met. I compared the files M1 (base) and M2 (b1f23b1d5) myself: they differ in the two fingerprint lines alone. No saved result is taken or saved: `read` and `write` are dropped in the library, and `--full --saved` is refused. |
| 2, the skill | Met in all three named sections; both copies are the same to the byte. Its command for checking groups, run on the four lists of its own table, gives three empty lists. |
| 3, quick measurement first | Met (M3, before slice 3). |
| 4, four older maps | Met in one round of two. Only `chancePerMinute` changed. The outputs of the search hold every step: 122 values from 0.051 to 0.172 for Las — wilczy trop, with 149 against 149 at 0.171 and 148 at 0.172; 290 at 0.029 and 268 at 0.03 for Las — wyręb; 351 at 0.026 and 336 at 0.027 for its rung. Las — wilczy trop II inherits. |
| 5, the wreck | Met by the program: 45.4 % against 51.8 %. Neither map's numbers changed. |
| 6, three bears | Unchanged; passes, 89.4 % against 92.4 %. |
| 7, other maps | None fails in M6. |
| 8, four checks | Each has a result; where a threshold was crossed the question went to the day's advisor. The answers were not reopened. |
| 9, full against quick | I ran `compare.py` and compared the four files with the downloads: 53 maps, each once, 0 differences, rules 11 + 9 + 23 + 10 checked and none failed. |
| 10, material for the request | In the report of slice 5; its figures agree with M6, M8 and the output of `compare.py`. The request itself is the orchestrator's. |
| 11, private notes | After the merge; not checkable here. |
| Acceptance | In M6 `no` stands only at Las — wataha and Las — wataha II, both excepted in D-448. |

Settlements to record: rows 1 to 5 stand in D-980, D-1030, D-449, the skill and D-448, and say what the code and the data do.
D-1023, D-64 and D-1003 stay unchanged, as the answers ask.

**The merges.** Neither holds a conflict resolution (`git show --cc` is empty for both). Between the measured commit
4836552c6 and the head nothing changed in `src/`, `balance/` or the reference programs; only
`tests/sim/carried-fields-fixture.mjs` did, so the final measurements speak of the head.

**Changed tests.** `tests/balance/craftwork.test.mjs` followed the new program in what the cook wears; the two things D-1350
asks of the program, both dishes fed and a solved map, are still asserted, so the test was not weakened. It changed
outside the slice's *Change*, as the handoff says. `tests/balance/quick-progression.test.mjs` gained a test that cites the
invariant `balance-instrument-threads`; no existing invariant test changed its expectation. No code made only to pass a test.
No reserved choice, trust boundary or screenshot is touched.

**Walks.** Slices 1 and 5 alter nothing a user sees, rightly. Slice 2 walked the command, slice 3 the cards of the four
maps; no walk was carried over to a later slice. Each own-work check names the weak place of its slice, save slice 3, whose search of other places missed Minor 1.

## Declined to judge

- The four answers in the report of slice 4 and the consent behind the exceptions of D-448: settled, not mine to reopen.
- The thin margins (Las — wilczy trop by 1 map run of 500): D-448 asks no margin, and both seed ranges are told for the request.
- Whether 17.2 % a minute on Las — wilczy trop is pleasant to play: a choice of the game; the task gave the lever and the order.

## Parts neither checked nor named:

none. D-980: both new sentences are held by the new test, which I opened (it checks the maps counted whole, every
program on every seed there, the runs asked on the other maps against the quick measurement, and that no saved result is
read or written). D-1030, D-448 and D-449 name their new parts as unchecked, with pairs of examples for D-448 and D-449.
No part lost an invariant, a test or a pair that the base gave it. The pair of D-980 from the foundation step went only
when the test came.

## Structure of the code

Lines before → after (`change_file_sizes.py`): `balance/progression.mjs` 1125 → 1053, the new `balance/stock-candidates.mjs` 98,
`balance/cli.mjs` 940 → 946, `balance/counted-programs.mjs` 154 → 161, `tests/sim/reference-programs.mjs` 3490 → 3496,
`tests/balance/quick-progression.test.mjs` 641 → 753, `tests/balance/craftwork.test.mjs` 860 → 898, each copy of the skill 1060 → 1121,
`src/browser/sim/data/archetypes.ts` 118 → 124, the map rows unchanged in length.
The size test passed on the head in CI, so nothing stands over a threshold. The move of slice 1 was made
because of the threshold and agrees with WAY-365: the plan gives the estimate, the four functions change together, were moved
word for word, and no file re-exports them. No dead code, no repeated code.

## Checks the product gives this review:

- Mutation testing by the reviewer of the whole change (`guidelines/testing.md`, "Mutation testing"): not run. It is due
  where the rules of the game in `simulation` change; here only data and one field the game never reads changed, which the rule exempts.
- Comparing tests with the rules of `guidelines/testing.md`, the source of each expected value and the reason of each changed
  expectation: done, no finding.
- Comparing new comments with `### Comments`, structure with the rule of size, and constants of the game in `balance/`: done; Minor 1 and 2.
- Review of a change to `.github/workflows/measure-progression.yml`: not due, the file did not change.

## Checks

| Check | Result |
|---|---|
| CI run 53254880730, `gh run view` | head bc6e438cc, success in all four parts and `tests-manual` |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0; 0 errors, 0 warnings, 154 info |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `.the-way` against the pinned commit | the same, 05c7b272 |
| `cmp` of the two copies of the skill | same |
| `diff` of M1 and M2; `compare.py`; `cmp` of the four files of M7 with their downloads | as above |
| `python -B .the-way/task-cycle/change_file_sizes.py fceb1d1d4 bc6e438cc` | as above |
| the command of the skill that checks groups | three empty lists |
| `node .runs/review-whole/soup-more.mjs .runs/measure/M4/measurement.txt 1 500 0 7 8 9`; the same with `501 1000 0 7 8`; with `1 500 1 7` | the table under "Out of scope"; stores of 8 and 9 solve fewer |
| `node .runs/review-whole/soup-base.mjs .runs/measure/M3/measurement.txt 1 500 0 5 6 7 8` | 148 with two dishes; 8, 85, 137, 132 with soup alone |

The probes import by paths relative to `.runs/review-whole/`, so they run from there, on the built `dist/`. `soup-base.mjs` reads
`reference-programs-base.mjs` beside it, made with `git show fceb1d1d4:tests/sim/reference-programs.mjs`.

Not run: no test file of my own, since CI ran every test on this commit; `progression`, held back by the handoff. No command ran over 15 minutes.

## Reach beyond the dispatch

- `.runs/measure/` and `.runs/pomiary/full/`: to compare the measurements myself and not from the reports.
- D-1350 whole and the row of the hut: the new program is the one that decision speaks of.
- `reports/executor-3-probes/` and `executor-5-probes/`: to check the steps of the search and rerun the comparison.
- WAY-365: the range moves code because of the threshold.

## Working copies

`.runs/review-whole/`: removed. Two probes kept in
`reports/review-whole-probes/`. No worktree was made.

## Unread material

Decisions of the index read whole: 5 (D-448, D-449, D-980, D-1030, D-1350), of 55 listed in full and 24 by heading. The index
covered the part `balance-tools` and the section on maps; I did not add the part `simulation` or `agent-workflow` as a whole. Of D-438, D-982, D-429 and D-488, which bear on the change
and stay as they are, I read the binding sentences and most of the rest, not every line of them. `guidelines/testing.md`, `coding.md`,
`coding-balance-instrument.md`, `coding-content-data.md` and `coding-simulation-module.md` were read whole. The task, the plan
and the named reports were read whole. The skill was read in its diff and the changed sections.

## Searches not found or unclear

none
