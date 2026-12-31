PASS e953709bed23f4693212cba76cbbff8c219d8fc9

Review of the whole change `9f21e54c98ba34fa6dba20786558af57baad4d57..e953709be`: 0 blocking, 4 Minor within the task, 1 Minor out of scope.

## Critical

None.

## Important

None.

## Minor

**M1. The way round the camp is tested in two of its three straight directions.**
Place: `src/browser/sim/journey-paths.ts:35-48` (`campOnEveryWay`), tests in `tests/sim/journey-paths.test.mjs`.
What is wrong: with the third direction (`from.q + from.r === goal.q + goal.r`) replaced by `false`, and with the check that the camp lies between the two tiles replaced by `true`, every selected test stays green. The first break would let a goal straight through the camp win a tie it must lose. The second would make a goal beside the camp lose a tie it must win. The same holds for line 37, a campfire on the camp tile itself in a tie with another one equally near.
Why it matters: D-1166 makes this rule binding, and a later change could break one direction unseen.
Evidence: survivors at `journey-paths.ts:41:5`, `41:25`, `44:5`, `37:7` and `37:35` in `reports/review-mutation.txt`. The code itself is right: `reports/review-probe-ways.mjs` compares it with a brute-force search over 3721 pairs of tiles (156 with every shortest way through the camp) and 31464 ties, with 0 wrong. An assertion on a tie along the third direction, and one on a goal beyond the character on the far side from the camp, would close it.

**M2. Some of what a journey gives back or takes is not held by a test.** The code is right in each case; the tests miss a break of it. All in `src/browser/sim/journey.ts`:
- line 377: on the return to the camp the gear stays with the character (point 5 of the task). With the gear lost instead, all selected tests pass, since the character of the return tests wears nothing. A test covers only the gear at „Zakończ” in the middle.
- line 194: after a death that took the gear, „Zakończ” and „Restart” do not give it back (point 6). No test holds that, only the state right after the settlement.
- lines 213 and 396: „Restart” and the settlement of a death act on the journey's character. Every such test has character 1, so taking the first of the team passes.
- line 105: setting off clears the stop note of an earning loop of that character alone. Clearing everybody's passes.
- line 226: the events `restartJourney` returns are asserted nowhere.
Evidence: survivors at `377:7`, `194:7`, `213:17`, `396:17`, `105:24` and `226:13` in `reports/review-mutation.txt`.

**M3. Two decisions that list the walks do not name „Idź — obóz”.**
Place: `foundations/decisions.md`, D-720 (how the scene shows each walk) and D-443 (which actions keep a kind of their own).
What is wrong: D-720 says how „Idź — piec” and „Idź — wędrowcy” are shown and D-443 says why they keep their own kinds; neither speaks of the walk to the camp. No sentence became false: by D-720 every action outside a fight takes the movement the data name, and it does.
Why it matters: `tests/view/doing-movements.test.mjs` and `tests/view/scene-picture.test.mjs` now expect the ordinary step and the walk to the right edge for the camp walk, with no sentence that asks for it. The author named the D-720 gap (word limit of the entry), but not the D-443 one.

**M4. Form of some changed entries.**
Place: `foundations/decisions.md`. D-1010, D-290 and D-368 gained a sentence, but their *Rejected* neither gives what was weighed for it nor says it is unknown, as they do for every earlier addition. D-1010, D-200, D-389 and D-453 now speak of a journey with no relation to D-1160, while D-71 and D-1166 have one. The content agrees with the code.

## Out of scope

**O1 (Minor, beyond this task). A function that only a journey's copy uses can be deleted.**
Place: `src/browser/sim/function-acts.ts`, `deleteRefusal` and `deleteFunction`, about lines 487-545.
They read `state.run` and not `state.journey`, though `deleteProgram` was extended for the journey. The copy of the journey keeps its own functions, so the journey and its „Restart” still run. D-1144 speaks of the copy of a map run alone, and no player can start a journey yet. A later task that lets the player change the program in a journey must settle it. Found by reading; no probe made.

## Declined to judge

- The reason „wygaszone na tej mapie” shown on a journey: wording of a screen no player reaches yet, named by the author.
- A reset of the game during a journey (`reset-scope.ts`) and the loss of a journey at a load: named by the author. The save leaves the journey out on purpose, and the game that is saved loads.
- Whether the numbers of a journey are balanced: no map changes, and measuring belongs to the end of the project.
- The merge of `origin/main`, which moved: the handoff leaves it to others.

**Parts neither checked nor named:** none. Two are held indirectly: „none on a journey” of D-389 by the test of `isAtCamp`, which the picture band reads through `inCamp`; the sentence on minutes in D-368 by `tests/view/fed-end-window.test.mjs`, whose `decision:` line quotes the older sentence.

**Checks the product gives this review:**
- Mutation testing by the reviewer of the whole change (`guidelines/testing.md`, D-94): run, once, 11 min 14 s. 400 mutants: 312 killed, 18 timeouts, 59 survived, 11 not covered.
  - Scope: `journey.ts`, `camp-walk.ts`, `journey-paths.ts` whole; `run.ts:305-317` and `739-757`; `loop-state.ts:9-30`; `skills.ts:374-392`; `gear.ts:90-110`.
  - Left out for the time limit: `ground.ts`, `game.ts`, `surroundings.ts`, `trip.ts`, `run-start.ts`.
  - Two patterns I gave (`branches.test.mjs`, `gear.test.mjs`) matched no file, so 5 test files ran.
  - Real gaps are M1 and M2.
  - Survivors in `gear.ts`, `skills.ts:384`, `run.ts:314` and `748` and `loop-state.ts:25` are behaviour of maps, gear and loops. Their own test files were not given, so these survivors prove nothing about them.
  - `journey.ts:282-283` (dropping the left-over real time at a stop) is not worth fixing in a test: the effect is under one game minute.
  - `journey.ts:133-134`: equivalent, the camp always lies in Las, which suppresses nothing.
  - `journey-paths.ts:22` and `36`: equivalent. Two goals never share a tile, and from the camp itself every goal gets the same answer. Line `37` is a real gap, in M1.
  - `journey.ts:348`: what differs is only whether counts already right are worked out again.
  - The rest are the texts of errors, the empty event lists of calls that change nothing, and guards for states the callers do not make.

## Checks run

In a built copy of the head unless said otherwise.

| Check | Result |
|---|---|
| `python .runs/heavy/heavy.py -- npm ci`, then `node scripts/build.mjs` | dependencies in place (exit code of `npm ci` not read), build exit 0 |
| `node --test --test-concurrency=2` on `tests/sim/`: journey-run, journey-beside, journey-tiles-run, journey-paths, camp-walk, surroundings, carried-versions, carried-fields-48, data; `tests/view/`: fed-end-window, camp-picture | exit 0, 271 pass |
| the same on `tests/sim/`: simulation-inputs, saved-game, saved-game-admitted; `tests/view/`: program-editor, rule-pick-view, doing-movements, icons (I also gave `minute-split.test.mjs`, which does not exist; the split of a span is `minute-span-split.test.mjs`, which I did not run) | 258 pass, 0 fail, 5 min 23 s |
| `python -B -m unittest tests.quality.test_function_and_file_size` through the queue | OK, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` (worktree) | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (worktree) | 0 errors, 0 warnings, 154 info |
| `python -B .the-way/task-cycle/change_file_sizes.py 9f21e54c9 e953709be` (worktree) | ok, 86 files |
| `.the-way` against the pinned commit | equal |
| `node <reports>/review-probe-save.mjs` | trust boundary, below |
| `node <reports>/review-probe-ways.mjs` | 0 wrong, see M1 |
| the mutation run | exit 0 |

Trust boundary, crafted documents of version 49:
- A foreign key `journey` (a real journey, null, an object, a text) is refused as `shape`.
- Minutes of `walkToCamp` missing, negative, fractional, text, null, infinite or not matching the sum are refused, and so is an own `__proto__` key among them.
- A `walkToCamp` rule with an extra field, and a camp program holding `walkToCamp`, are refused.
- A plain `walkToCamp` rule, an Understanding that knows it, and such an action under way on a map are well formed and load. The last one plays on with no error, as D-213 admits.
- A version 48 document with a `walkToCamp` rule and a `journey` key goes to the reader, which leaves the journey out, and the load accepts the game it makes.

Proof that maps play as before (author's, read and not repeated): `compare-runs.mjs` compares the whole game state and all events. `compare-result.json` gives 219 pairs, 109500 runs, 0 differ. `compare-sensitivity.txt` shows that it sees one degree of cold, a skill no longer suppressed and an enchantment no longer silenced. I judge it sound; the author made it before the last move of code (`run-start.ts`) and repeated 4380 runs after it with 0 differ. The move itself I read: no behaviour changes, neither file re-exports, `run-start.ts` imports nothing from `run.ts`.

The requester's points: temperature and suppressed skills go through `surroundings.ts`; the rules and signs judged anew in the minute of the entry onto another land are held by „in the minute of the entry the character picks by the land entered, and so are the rules judged” in `journey-run.test.mjs`; there is no new sign of a rule that never runs; D-387 is changed together with D-71.

Not run: the whole suite, `tests/sim`, `tests/view` and `npm test`, which the handoff leaves to GitHub; I have not seen its result. No browser: no player reaches the changed behaviour yet.

Commands over 15 minutes, or stopped at a limit: none.

## Reaches beyond the dispatch

- `.runs/heavy/heavy.py`, the queue the handoff orders.
- `npm ci` fetched packages from the npm registry by the lock file.

## Working copies

- `.runs/review-whole/head`, a git worktree at the head: removed with `git worktree remove --force` and `git worktree prune`. The directory `.runs/review-whole` with its notes is removed too.
- Left in `reports/`: `review-probe-save.mjs`, `review-probe-ways.mjs`, `review-mutation.txt`, `review-mutation.json`.

**Unread material:** Of the 626 decisions of the index I read 17 whole: D-58, D-71, D-120, D-128, D-170, D-200, D-290, D-368, D-387, D-389, D-443, D-453, D-720, D-1010, D-1144, D-1160, D-1166. I read the decision text alone, without rationale and rejected ways, of the others listed in full, 97 with these; the remaining 529 by heading. Bearing on the change and not read whole: D-22, D-118, D-179, D-183, D-190, D-206, D-213, D-386, D-425, D-1040, D-1070, D-1161 to D-1165, D-1167 to D-1169, D-1230. Guideline and instruction files not read whole: `guidelines/styleguide-browser-view.md` and `guidelines/coding-browser-module.md` (the changed and searched lines only), `.claude/skills/loop2-scene-art/SKILL.md` (the changed lines only).

**Searches not found or unclear:** none.
