FAIL 8b3ce975

# Review — slice 9 (trust boundary: the load of a saved game), task mapy-maga

Range `a603d0b0..8b3ce975`, two commits: `4904f3fe` (the D-289 quotation) and `8b3ce975` (the load).
`git rev-parse HEAD` in the worktree is `8b3ce975f540847bc64d740f97e77fd0d969327c`, the head given.

## Findings

### Critical

none

### Important

**I-1. The new test file is not on the mutation tool's list, so the invariant `mutation-test-selection` fails.**

- Place: `stryker.config.json`, key `tap.testFiles` (unchanged by the range); the file the range adds,
  `tests/sim/saved-game-suppression.test.mjs`.
- What is wrong: the slice adds a `tests/sim/*.test.mjs` file without listing it among the StrykerJS
  test files. The invariant (`foundations/invariants.md:618-626`) says: "The StrykerJS configuration
  lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`." Its test fails at the head.
- Why it matters: the full gate (`npm test`) runs `tests/quality/test_mutation_test_selection.py`,
  so the change cannot go through the gate as it stands; and until listed, no mutation run counts
  this file's assertions, so a reviewer's Stryker run on `saved-game.ts` shows the new refusals as
  survivors.
- Evidence: `npm test -- tests/quality/test_mutation_test_selection.py`, exit 1, "Items in the second
  set but not the first: 'tests/sim/saved-game-suppression.test.mjs' 'tests/sim/suppression.test.mjs'
  'tests/sim/suppression-reasons.test.mjs' 'tests/sim/suppression-effects.test.mjs'". The output is
  kept in `reports/slice-9-review-mutation-selection.log`. The other three files come from earlier
  slices (outside this range); the check already failed at the base for them, and this slice adds a
  fourth. A fix lists all four, the way `c0ecb393` did for the spells tests in the previous task.
- The plan's *Change* for this slice does not name `stryker.config.json`, and no later slice of the
  plan does (a search of `plan.md` for `stryker` finds nothing): the plan mandates the omission, and
  it is still a defect.
- Within the task: yes. Blocks.

Contradiction: yes — invariant `mutation-test-selection` (`foundations/invariants.md:618-626`)

### Minor

**M-1. The guidelines of the saved game do not name the new refusals or the walk-end rule.**
`guidelines/coding-saved-game.md:116-131` lists what the load checks against the data, among it
"Kolejność tur z postacią pierwszą (`characterFirst`) jest wartością logiczną, prawdziwą tylko u
postaci, która kupiła „Rozbłysk”" — now also only on a map that does not suppress its tree — and
nothing on what a suppressing map removes. The row of `src/browser/sim/saved-game.ts` in the
trust-boundary table of `guidelines/testing.md:176` does not name
`tests/sim/saved-game-suppression.test.mjs` or its cases. Neither file is in the slice's *Change*,
and the executor reports it (concern 2). No reader is misled into a wrong refusal today (the
guideline allows refusing more), so Minor. Question to the orchestrator below.

**M-2. A latent over-refusal of practice if a pair is ever grown by two skills, one suppressed
(out of the slice: no data today).** `practiced` in `src/browser/sim/skills.ts:207-214` pays
practice to `skillsGrowing(action, item)[0]`, the first grower in data order, whatever the map
suppresses; `suppressedPair` admits the action where some grower is not suppressed, and `practice`
(`src/browser/sim/saved-game.ts:456-465`) refuses any practice in a suppressed skill. With a pair
grown by two skills, the first of them suppressed, the game would pay practice the load refuses
(D-386). No pair of today's data has two growers (`src/browser/sim/data/skills.ts:36-121`), so no
game state is lost today; this goes beyond the slice and the task's data.

## The slice against the task and the foundation

- *To do* 1–4 (`task.md:28-35`) and the slice's *Goal*: the map runs of Pustkowie and Martwa strefa,
  manual and of an earning loop, going on and ended (a completion, a death, a loop after each of its
  ends taken), load back as they were (test 1, verified passing); what only a suppressed skill gives
  is refused as `shape` on Martwa strefa and loads on Las — jar (test 3); the set is named in the
  executor's report; the version stays 15 (no change of `SAVED_GAME_VERSION` in the diff); the D-289
  quotation now begins its binding sentence (`foundations/decisions.md:10274-10276`, checked word for
  word) and the foundation check passes.
- D-120: the load judges suppression by the pair of verb and target, every grower suppressed, which
  is the complement of `pairOpen` with the suppressed skills removed
  (`src/browser/sim/understanding.ts:75-85, 145-158`), so it never refuses an action the repertoire
  opens on that map; the character keeps its skills, practice and ranks in suppressed trees (admitted).
  `characterFirst` is judged with `skillsOn`, as `resolveCombat` decides it
  (`src/browser/sim/combat.ts:343-345`).
- D-386, over-refusal: I looked for game paths that make what the load now refuses on Martwa strefa.
  A burning campfire comes only from `lightCampfire` (`run.ts:323-365`; `program.ts:590-611`: „Dorzuć”
  needs a burning one); a burning item only from `lightItem`; `characterFled` only from `fight.fled`
  (`combat.ts:275-279`); practice of a run only from `practiced` of carried-out actions; an earning
  loop stays on one map (`loop.ts`). None is reachable there.
- The walk-end rule (D-71, D-386): a death in the body's step stops before the finish, the activity
  kept and the character not moved (`run.ts:630-648`), so distance 1 stays right for a death; a
  completion is checked after the finish (`run.ts:871-880`), so an activity whose `endMinute` equals
  the completion minute has finished and moved the character. The rule is exact, widened on every
  map for that case only; the executor names it (concern 1). I agree it is required by the *Goal*.
- D-213, hostile input: every new comparison reads values already checked (`mapId` from the data,
  `oneOf` before `combatOutcome` compares, the completion read before `completedAt` is taken); test 5
  sweeps the places the new code reads with twenty hostile values and removals.
- D-140, D-200, D-206, `save-version`: agree with the code. No invariant test of before is changed;
  the changed line of `tests/sim/suppression-reasons.test.mjs` is a `decision:` comment.
- Reserved choices: none taken.
- Guidelines: `coding.md` (linter, formatter, size: D-425 exception, 0 over a threshold),
  `coding-saved-game.md` (refusal not exception, strict reading, no version rise without a shape
  change: kept), `testing.md` (trust boundary marked `invariant: save-version`, seen failing;
  expectations from D-120, D-386, D-213; data chosen by identifier; preconditions marked) — kept,
  save M-1 and I-1.
- Tests passing for the wrong reason: none found. The case "the character first" could have been
  refused by the order of the exchanges rather than by the map; mutant M3 below shows it fails on the
  map check alone. No branch or value made for a test's input in the product code.
- Own-work check: the requirement the executor names (no over-refusal on the new maps) is where this
  change is weakest, and its sweep (89 711 loads, 0 refused, stored in `executor-9-sweep.log`) would
  catch it; I did not rerun the sweep.
- Walk: the executor's judgment (behaviour a user sees: which saves come back; no screen changes)
  agrees with the change; its cases follow from the *Goal*; the unchecked ones give reasons.

## Declined to judge

- Minutes counted to `feedCampfire`, nature energy under the cap, revealed tiles, wear, rule counts and
  `stoppedLoops` practice admitted on Martwa strefa (executor choices 3–5): the slice asks to refuse
  only what the simulation would carry on; whether a record of no consequence should be refused is a
  matter of strictness the task does not settle, and admitting loses no game-made save.
- The verb-based `suppressedActionOn` used by the reasons of the editor (`understanding.ts:352`,
  `program-editor.ts:737`) against the pair-based judgment of the load: no map of today's data tells
  them apart, and the reasons belong to slices 4–6, outside this range.

## Checks run

| Command | Where | Exit | Result |
|---|---|---|---|
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | base `a603d0b0` plus the new test file only (a worktree) | 1 | 2 pass, 3 fail: "wasteland" (walk end), "a manual map run on Martwa strefa: the activity „wrap” going on", "a minute of „wrap” on Martwa strefa" |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | head | 0 | 5 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | head | 0 | 60 pass |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | head | 0 | 16 pass |
| `npm test -- tests/sim/saved-game-spells-cast.test.mjs` | head | 0 | 3 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | head | 0 | 14 pass |
| `npm test -- tests/sim/weapon-wear.test.mjs` | head | 0 | 12 pass |
| `npm test -- tests/sim/suppression-reasons.test.mjs` | head | 0 | 9 pass |
| `python -B .the-way/elements/common/foundation_check.py` | head | 0 | 0 errors |
| `npm test -- tests/quality/test_mutation_test_selection.py` | head | 1 | four `tests/sim` files unlisted (I-1) |
| `node tests/quality/eslint-size-rules.mjs` | head | 0 | 0 functions and files over a threshold |
| `npx prettier --check` and `npx eslint` on the three files | head | 0, 0 | clean |

Hand mutants of `src/browser/sim/saved-game.ts` in a worktree of the head, each run with
`npm test -- tests/sim/saved-game-suppression.test.mjs` and reverted with `git checkout`:

| Mutant | Exit | Failing case |
|---|---|---|
| M3: `characterFirst(read.characterFirst, skills)` (no `skillsOn`) | 1 | "a manual map run on Martwa strefa: the character first" |
| M4: the flight refusal of `combatOutcome` disabled (`&& false`) | 1 | "a manual map run on Martwa strefa: a flight by „Podmuch”" |
| M8: `practice(read.practice)` in `combatResult` (no map) | 1 | "… practice of a spell tree in the result" |
| M9: `practice(read.practice)` in `earningLoop` (no map) | 1 | "practice of a spell tree at an earning loop on Martwa strefa" |
| M10: `arrived = completedAt !== null && endMinute >= completedAt` | 1 | "deadZone: a manual map run completed", "wasteland: the walk still going on its own tile" |

Not run: StrykerJS on `saved-game.ts` — a run over its changed lines with the whole simulation list
per mutant does not fit the 30-minute bound, and until I-1 is fixed the tool would not run the new
file at all; the hand mutants above stand in for it. The executor's mutants A and B and its sweep
were not rerun (claims, consistent with what I saw). The full gate was not run, by the rule of the
session.

## Reaches beyond the dispatch

- `stryker.config.json`, `tests/quality/test_mutation_test_selection.py` and
  `foundations/invariants.md:618-626` (`mutation-test-selection`): whether the new test file is
  registered, by the mutation-testing rule of `guidelines/testing.md`.
- `plan.md`: a search for `stryker`, `testing.md` and `coding-saved-game` — whether a later slice
  registers the file or updates the guidelines (none does).
- `src/browser/sim/understanding.ts:66-160`, `src/browser/sim/skills.ts:157-214`,
  `src/browser/sim/data/skills.ts:19-122`, `src/browser/sim/data/maps.ts:85-88, 500-535`,
  `src/browser/sim/program.ts:130-170, 590-620`, `src/browser/sim/combat.ts:255-364`,
  `src/browser/sim/run.ts:590-910`, a search of `loop.ts` for `mapId` and `practice`, a search of
  `src/browser/sim` for `campfires:`, `burningItems:`, `characterFled`, `feedCampfire` and of
  `src/browser` for `suppressedOn`, `skillsOn`, `suppressedActionOn`: what the game can make on a
  suppressing map, against the new refusals.
- `src/browser/sim/saved-game.ts:425-465, 950-980, 1205-1215` read whole beyond the diff hunks.

## Working copies

- `.runs\review-slice-9\base` — worktree of `a603d0b0` with the
  new test file added, `.the-way` initialized, `node_modules` as a junction to the worktree's own.
- `.runs\review-slice-9\head` — worktree of `8b3ce975` for the hand
  mutants, set up the same way.
- `.runs\review-slice-9\` — the logs of the runs.

The junctions were removed first (`rmdir`, the shared `node_modules` checked intact), both worktrees
removed with `git worktree remove --force`, then `git worktree prune`, and the directory
`.runs\review-slice-9` deleted. No remainder. Kept beside this report:
`slice-9-review-mutation-selection.log`, the probe of I-1. The reviewed worktree is clean and at
`8b3ce975`; the focused runs there rebuilt the ignored `dist/` only.

## Questions to the orchestrator

1. I-1: the fix touches `stryker.config.json`, outside the slice's *Change*. Recommended: a fix of
   this slice lists all four unlisted `tests/sim` files, so the invariant passes at once.
2. M-1: is the update of `guidelines/coding-saved-game.md` and of the `saved-game.ts` row of
   `guidelines/testing.md` carried by the return step? Recommended: yes, there, naming the new cases
   and the walk-end rule, as the previous task's docs commit did.

## Unread material

- Of the executor's helper files, `executor-9-sweep.mjs`, `executor-9-trace-build.mjs`,
  `executor-9-walk-states.mjs` and `executor-9-sweep.log` were not opened; I took the sweep's result
  from the report as a claim and did not rerun it.

Everything else the dispatch names was read whole.

## Searches not found or unclear

- `plan.md` for `stryker` and for the guideline files of the saved game: no slice registers the new
  test files with the mutation tool or updates those guidelines.
- The handoff gives D-120 as `foundations/decisions.md:7914-7944` in the slice text and `7914-7958`
  in the list; the entry runs to 7958 (its rationale and rejected options), and I read it to 7958.
