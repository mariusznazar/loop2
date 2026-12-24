FAIL de25cf8a54fc23ff36d490e23fbfbe93facc3615

# Review of the fix of correction 1, range 581a45c1..de25cf8a, and the mutation run of D-94 over 6f6a61a5..de25cf8a

The fix is good: C1, C2 and C3 are fixed and the fix brings nothing blocking. The FAIL comes only from the mutation run, which D-94 gives to the reviewer of the whole change and no review had made. It shows one gap I grade Important. The code of the game is right in every place I probed; what is missing is tests. Counts: 1 blocking, 4 Minor, 1 out of scope.

## The findings of correction-1-findings.md

| Finding | State | Evidence |
|---|---|---|
| C1 | **fixed** | `.rule-list-row.rule-apart` draws an inset `box-shadow` in the colour `--warning` and sets no `outline`. The invariant `browser-view-focus-outline` passes, 3 tests. In headless Chromium, at the size of a computer and of a phone (360 px), the focused row set apart keeps its ring (`2px solid rgb(251, 244, 234)`, offset 2px) together with the amber line. I looked at the picture of the phone: both rows, their bars and the ring are visible. The fix's author had not looked at the phone. |
| C2 | **fixed** | the seven files stand in `stryker.config.json`; the mutation-test-selection test passes |
| C3 | **fixed** | the whole sentence, the number words and the forms of „reguła” stand in `HINTS.sharedCondition`; the view only chooses the form. The sentences the tests expect did not change. 47 tests of the advice and the hints pass. |

D-811 now says "line" for "outline"; its meaning is the same.

## Critical

None.

## Important

### G1. Three rules of the threshold explanation can be taken out of the game and every test stays green

- **Place:** `src/browser/sim/rule-faults.ts:99`, `:122` and `:373`; the tests are in `tests/sim/rule-faults.test.mjs:201`, `:252` and `:416`.
- **What is wrong:** D-305 limits this explanation to what is certain: "every rule that gathers the item and can itself start stopping below that number by „Zapas poniżej”". No test holds these three parts of it:
  1. **Line 99, a rule that cannot be used.** A rule with a reason of its own, such as „Obchód” whose branch is not bought, gets no threshold explanation, and counts as no source of the item. Two cases are named for exactly this, "of a rule with a reason of its own" and "of a branch not bought", and both pass with the check removed. In the first, the unbought patrol then counts as gathering without a limit, so nothing is explained. In the second, a patrol brings up to 12 pieces, so 3 + 12 is enough for the campfire anyway.
  2. **Line 122, only „Zapas poniżej” is a limit.** With „Mam co najmniej” of the same item read as a limit too, a program that gathers without end would be explained as one that stops.
  3. **Line 373, the game waits while another lacking item can still be gathered.** With `every` changed to `some`, the mark would begin while the other item is still gathered. The present case "something else lacks too" uses a wolf hide, which no rule gathers.
- **Why it matters:** a later change of the search could tell a player that a rule will never start when it can, with the whole gate green. The first part is also a test that asserts nothing of what its name says, which is what makes this Important and not wider coverage.
- **Evidence:** I made the three changes together in the built simulation of a scratch tree and ran all 178 files of `tests/sim/`: 2661 tests pass, 0 fail. With the same three changes, 4 cases of `reports/review-correction-1-fix-gaps.test.mjs` fail; on the head all 9 pass.
- **Fix:** give the two named cases programs that fail without the check, and add a case for each of the other two parts. The cases "99", "122" and "373" of the probe can be taken over as they are. No product code changes.

Contradiction: no — the code does what D-305 says.

## Minor

- **g2. The sources of another item.** `rule-faults.ts:199, 202, 206`: nothing shows that a recipe, loot or „Zabierz” of a different item leaves the mark standing. The probe case "199/202/206" kills these.
- **g3. Conditions joined in a list.** `rule-faults.ts:291-296`: the search for whether the rule would start is never tested with „Zapas poniżej” inside „wszystkie / dowolny”, nor with one that does not hold now. Probe cases "290-298" and "296".
- **g4. The marks through a run and after it.** `fault-marks.ts:77` (another character of the team), `:81` (branches of the run or of the team), `:112` (the next run after a returned branch), `:263` (one of two marks goes). `reports/review-correction-1-fix-gaps-marks.test.mjs` holds the first and the last two, and `:81`; all 4 pass on the head. `:215-217`, the entries judged anew when a discovery changes the program or the Understanding inside a minute, is also held by no test; I wrote no probe for it. Smaller still: which item and slot „Załóż” concerns (`rule-faults.ts:156-183`), a gathering rule with more alternatives than the limit (`:118`), and which of two contradicting pairs is named (`rule-conditions.ts:132`).
- **c1.** From the review before, not in the findings file and not changed: a lone „lub” condition stands in round brackets in the explanation (`src/browser/view/rule-fault-words.ts`, `joinedSentence`).

## Out of scope

- `game.ts:739, 748`, `reset-scope.ts:65, 132, 144, 146`, `gathering.ts:99, 115` and `saved-game.ts:1884, 1885, 1921, 1922, 1939` have survivors in lines this change did not write; they came in because D-94 takes whole functions. Among them are the discovery made in the minute a creature is defeated, the skill bonus to the chance of gathering, and the refusal of counts without their program. The tests I left out may hold some of them.

## The mutation run

Ranges: each whole function with a changed line, and new files whole, 30 ranges, listed in `reports/review-correction-1-fix-survivors.txt` with every survivor.

| Group | Mutants | Never killed |
|---|---|---|
| `fault-marks`, `rule-conditions`, `rule-faults`, `shared-condition` (new files) | 822 | 97 |
| `combat`, `first-rule`, `game`, `gathering`, `programs`, `reset-scope`, `run-readouts`, `skills` | 497 | 42 |
| `saved-game` | 221 | 10 |
| `data/actions`, `data/hints` | 0 | data alone, the tool makes no mutant there |

**How it differs from D-94's plain command.** With the whole configured list the first run without mutants does not end within the tool's 5 minutes: `carried-fields` alone takes 498 s, `carried-save` 311 s, `saved-game` 206 s. So I ran each group against the listed tests that hold its code, then ran the survivors again against more of the list. A mutant killed by part of the list is killed by the whole list. A survivor may still be killed by a test I left out; for G1 I checked that apart, as above. `saved-game.test.mjs` took part in the run for `saved-game.ts` without its one case of 141 s.

**Assessment of the survivors not named above.**

- *No visible difference (equivalent):* guards and `?.` on states that cannot be reached; the cache of the search (`fault-marks.ts:108-113`, except `:112`), which only saves work; early returns that give what the full way gives; `Infinity` and length guards (`rule-faults.ts:118` for an empty list, `:129`); `:322`, `:326`, since a rule is judged by its own conditions; `:296` where the condition already holds; the values `true` of a list of names (`saved-game.ts:503-505`).
- *Same on today's data:* `rule-faults.ts:197` and `:202`, as no recipe asks for what it makes, and the loot of the maps does not tell the two apart; `first-rule.ts:40`.
- *Not worth a test:* the words of errors for programmers, the names of commands, `events: []` changed to a list with one odd text, and the limit of alternatives at `rule-conditions.ts:106`, which bounds the time of the calculation.

No mutant was set aside as one that does not compile.

## Declined to judge

- The `progression` measurement, `.runs/measure/`: another stage.
- The finger drag on the phone, open from remark 5.

## Checks

| Command | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` | de25cf8a, clean, before and after |
| Prettier `--check` and ESLint `--max-warnings 0` on the changed files | exit 0 |
| `node scripts/build.mjs --check` | exit 0 |
| `python -B -m unittest discover -s tests/invariants -p test_browser_view_focus_outline.py` | exit 0, 3 tests |
| `python -B -m unittest discover -s tests/quality -p test_mutation_test_selection.py` | exit 0, 1 test |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `node --test` on shared-condition-words, program-panel-advice, tutorial-shared-condition, rule-fault-both, sim/hints | 47 pass, 0 fail |
| focus probe in Chromium, computer and phone | pass |
| StrykerJS, 11 runs through the queue, concurrency 3 | all ended |
| `node --test` on the two new probes, on the head | 9 and 4 pass, 0 fail |
| the 178 files of `tests/sim/` with the three changes of G1, in two parts | exit 0 twice; 2517 and 144 pass, 0 fail |

Not run by me: `npm test`; the whole of `tests/quality` and `tests/invariants`, which the author reports green (103 and 209 tests) on 3bf801ed, one commit before the head; that commit changes one comment line of a test.

**Long commands.** The author's `tests/invariants`: about 23 min, one process. My mutation runs: the longest 11 min 49 s, about 57 min together; they go one after another in the queue, 3 processes each. One run of mine for `saved-game` was stopped by me after 3 minutes and split.

## Reaches beyond the dispatch

None new. I stopped only processes of my own, by their numbers.

## Working copies

`.runs/review-correction-1-fix/` with its worktree is removed. Kept in `reports/`: `review-correction-1-fix-gaps.test.mjs`, `review-correction-1-fix-gaps-marks.test.mjs` (to run: copy into a directory two levels under the root, after a build) and `review-correction-1-fix-survivors.txt`.

## Unread material

The slices of the change other than the simulation ranges above and the fix, which earlier reviews read.

## Searches not found or unclear

None.
