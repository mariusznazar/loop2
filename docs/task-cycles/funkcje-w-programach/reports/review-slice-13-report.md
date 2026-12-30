PASS d412e4412197acb0fce066b50f63bd581575ee6d

Review of Slice 13, range `151967872..d412e4412` (two commits). No Critical and no Important finding.

## The departure from the plan: accepted

The plan asks that a composed number stand "only where the copy holds that use and that rule" in five places. The code compares it with the copy in the counters and the kept marks, and checks only its form in the action under way, the turns of a fight and the starts of rules. This is right, and the plan's sentence is the defect:

- The game itself writes such states. My own play of random acts (`review-slice-13-states.mjs`, seeds 1 to 5, 24 770 states) gave 488 states whose action under way names a rule the copy no longer holds, and 240 whose last fight does so in its starts of rules. Every state loaded and came back equal. The second number is the proof the executor's report says it lacks for a fight. A strict reader would refuse each of these saves, against D-386.
- A plain number in the same three places was never compared with the copy either, so the boundary is no weaker than for rules of the program.
- What stays refused is what the game cannot write: a composed number in the map run of an earning loop, and one in a game that never had a function. Both refusals are held by a test that fails when the check is taken out.
- A made-up number that passes did no harm in my probe: each admitted document was saved and loaded again and played on for 3 game minutes, with no error of the code.

## Findings

### Critical

None.

### Important

None.

### Minor

1. `src/browser/sim/function-acts.ts`, `edition` (the check after `checkFunctionContent`). `contentOf` of `src/browser/sim/program-check.ts` now refuses a rule number not below `COMPOSED_NUMBER_BOUND` for the edited content too, so the same check with the same message in `edition` can never act, and its comment "is refused here" names the wrong place. Harm: two places to change for one rule. Evidence: reading of both functions. The file is outside the slice's Change, and the executor named it. A later slice that touches the file can take the check out.
2. `tests/sim/saved-game-fixture.mjs`, comment over `DOCUMENT`: it goes on listing what each version added, now with version 44. `guidelines/coding.md`, "Comments", keeps the history of changes in git and the decisions. The form was there before; the slice extends it.

## Declined to judge

- D-1146, *Verification*, says that no test checks any part of it, while tests name it by `decision:`. The sentence was already untrue at the base of this range (`tests/sim/program-functions.test.mjs`, `tests/sim/function-acts.test.mjs`, `tests/view/function-list.test.mjs`), and this slice writes no foundation entry. The foundation step should correct it.
- The limit of 64 KiB for a stored save (D-104): a map run now stores the functions of the copy and of its base beside the list. I measured no size; the slice settles no limit.
- An array with an own key `constructor` makes the load throw out of `.map` in `checkProgramBy`. The code stood so at the base for `groups` and `rules`, and the rules of a function reach the same line. No JSON text gives an array such a key, so no document from the server can hold it.
- The carrying of version 43 and of functions (Slice 14) and `screen-layout` (Slice 15).

## What was checked against the task and the foundation

- To do, item 16, as far as this slice goes: functions are kept and the version is 44. Item 17: a use is an object `{ use }`, read by its exact keys, so a new key needs a raise of the version.
- D-1146: a use of a function of the other kind is refused, a camp function with a map action is refused, and a copy holds functions „na mapę” alone.
- D-206: the version rose with the shape. D-386: see above.
- `save-version`: the tests refuse with `shape`, and version 43 is refused as `version`. No invariant test was changed in its meaning; `tests/sim/saved-game.test.mjs` took version 43 into its refused versions.
- The document of version 43 is equal, by deep strict comparison, to `DOCUMENT` of the fixture at `151967872`.
- `guidelines/coding-saved-game.md`, the new section and the two changed sentences, say what the code does.
- No reserved choice is taken. No code serves the input of a test. No screenshot is among the commits.
- The executor's walk: its judgment that the change alters what a player sees is right; its cases follow from the slice's goal and include the changed and unsaved function; the unchecked cases are named. It gives no reason for each of them. The camp function, two uses of one function, a loop with a function and a fight are covered by the tests or by my probe at the level of the simulation; the phone layout was not checked, and the slice changes no screen.

## Checks run

| Command or method | Result |
|---|---|
| `heavy.py -- node --test --test-concurrency=2` with the nine saved-game files of the slice's Checks and `program-functions`, `function-acts`, `function-copy` | exit 0, 244 pass, 0 fail |
| the same with `program-functions-reading`, `function-fed`, `program-closed-lists`, `program`, `import-cycles`, `tests/view/state-store` | exit 0, 55 pass, 0 fail |
| `tests/sim/carried-save.test.mjs` | 6 failing tests, the number the executor announced for Slice 14; I read their names, not their assertions |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | OK, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | "0 errors" (exit code not read, the output was piped) |
| `npx eslint` and `npx prettier --check` on the changed code files and new tests | clean |
| `node review-slice-13-states.mjs <seed>`, seeds 1 to 5: random acts on functions, programs, copies, runs with fights, loops and partial resets (never of the characters or the discoveries), each state saved and loaded | 24 770 states, 0 refused, each equal after the load |
| `node review-slice-13-hostile.mjs`: 40 hostile values, a removed key and foreign keys (`__proto__`, `constructor`, `-0` among them) at 821 places of the functions, copy, programs, counts, faults, one loop's program and the action under way | 35 701 documents; the only throws are the 35 of an array's own `constructor` key (Declined to judge); no admitted document failed when saved again or played on |
| 13 breaks of the reader and the program check in a copy of `dist/`, each with `saved-game-functions.test.mjs`; the unbroken copy passes 17 of 17 | 13 of 13 caught |

The two probe scripts stand beside this report; run each from this directory, as `node <file>`.

I used the `dist/` standing in the worktree, not a build of my own: no source file of the simulation is newer than its `saved-game.js`, and the new checks are in it.

**Not run:** a browser (the walk is the executor's); `carried-sweep-1` to `-4`, `carried-fields`, `carried-fields-versions`, `carried-versions`, `saved-game-pieces` and `saved-game-spells` (announced as failing until Slice 14); the whole suite (forbidden by the handoff). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

Read to learn which states the game makes: `function-acts.ts`, `function-copy.ts`, `programs.ts`, `reset-scope.ts`, `kept-copy.ts`, `fault-marks.ts`, `first-rule.ts`, and parts of `game.ts`, `loop.ts` and `combat.ts`, all in `src/browser/sim/`; `tests/sim/function-fixture.mjs` and `tests/sim/understanding-fixture.mjs` for the probes. `plan.md` was searched for D-1146 and for the size limit, for the first and second line of Declined to judge.

## Working copies

`.runs/review-slice-13/` held the scripts, the fixture of version 43 and a copy of `dist/` and `tests/sim`; removed.

**Unread material:** `src/browser/sim/types.ts:187-297` and `:946-1030`, `tests/sim/carried-document-42.mjs:1-12` and the named ranges of `tests/sim/saved-game.test.mjs` were not opened as such; of `types.ts` I read only the lines that name a rule's number, and of the test file its diff. The rest was read whole.

**Searches not found or unclear:** none
