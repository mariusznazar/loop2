PASS 4b01f04d

# Review of the whole change — task podzial-game-i-run

Range `0b061a54e8c1df38b42a6d9f5836d9b8c8af4be1..4b01f04d` (six commits `d3113c99`, `eb2b6410`, `f4bddf66`,
`e473ddea`, `430bf1a1`, `4b01f04d`); `git rev-parse HEAD` in the reviewed worktree gave
`4b01f04d5b83036d0969d7f1be2ce3e46db54e1a`, the head given. Route: one author without a plan, so no slices; every
blocking finding would come from none of a plan's slices. Method: `.the-way/task-cycle/review/SKILL.md` with
`whole_change.md`.

Counts: blocking 0; Minor 7 (3 inside the task's scope, 4 outside it); out-of-scope findings 4 (the four Minor ones
marked so) and 2 lines of *Declined to judge*.

## Blocking findings

None.

## Minor findings

M1 — inside the task's scope. `src/browser/sim/game.ts:511`. The comment over `settleCompletion`, edited by
`430bf1a1`, has one line of 144 characters ("one use of the team's resurrection where one is spent, and leaves a full
stock as it is, as `teamAfterFirstCompletion` gives it; the run holds which it was. With no map run, no completion, a
completion of a solved map or a completion settled,") while every other comment line of the file wraps near 100.
Why it matters: `game.ts` is the exemplar of `simulation-module` (D-35), and `guidelines/coding.md`, rule
`### Comments`, says the exemplar's comments are copied with it. Evidence: an awk run over the changed simulation
files found no other comment line above 108 characters. Fix: rewrap the paragraph.

M2 — outside the task's scope (the fix of `types.ts`); the naming of it before the human is the cycle's.
`src/browser/sim/types.ts:23` re-exports ten types of `data/*.ts` and `pieces.ts`. The rule
`### No re-export in the simulation` that `4b01f04d` writes into `guidelines/coding.md:343-354` (row 1 of
*Settlements to record*) forbids that for every file of the simulation. `guidelines/coding-simulation-module.md:56`
keeps `types.ts` as `copy`, so the table offers as a pattern a file that breaks the new rule. That is the very harm
the rule's reason names ("wzorzec ... jest kopiowany razem z tym, co pokazuje"). The author reported it as concern 1.
Grade: the task's *To do* 4 limits the removal to `game.ts`, `run.ts` and the files cut from them. Re-pointing about
100 importers of `types.js` is a task of its own. But `.the-way/task-cycle/skill/foundation_step.md:37-42` says a
question for the human arises where "a row's meaning cannot hold — the code shows an exception the row does not
allow". Under the delegation that question is the orchestrator's: either the request names the exception before the
human, with a follow-up task, or `types.ts` gets a status other than `copy` until it is fixed.

M3 — outside the task's scope. Row 3 of *Settlements to record* stands in `.claude/skills/loop2-balance/SKILL.md:446-450`
and in `.agents/skills/loop2-balance/SKILL.md`, the place its *Goes to* names, and both copies are identical.
`AGENTS.md` sends an agent to that skill only to measure balance, or for a change of the curves, tiers, prices,
healing or reference programs. An agent that rebuilds the simulation without meaning to change how it plays is not
sent there. So the rule may not reach the agent the row's "What the cycle would otherwise guess" is about. A line in
`AGENTS.md` beside the line about the curves of practice would reach that agent, but it would be a new settlement
for the human: the row names the skill file alone. This was the author's concern 2.

M4 — outside the task's scope. `src/browser/sim/loop.ts` keeps two copies of the guard of a safe moment
(`assertMoment`, and the check in `takeEnd`). `requireSafeMoment` in the new `src/browser/sim/safe-moment.ts` is the
same code, now exported. The change did not write these copies. The task's *Out of scope* gives the guard of a safe
integer to group B, item 12. This was the author's concern; a candidate for a later clean-up.

M5 — inside the task's scope (what the request states for *To do* 9). The author's report, "Survivors outside the
task (not fixed)", lists the survivors of `requireSafeMoment` (base lines 94 and 96) as outside the task. This task
moves that function, to `src/browser/sim/safe-moment.ts`. *To do* 9 asks for the survivors in moved code and puts the
result in the PR. The six survivors are about the text of the refusal. `guidelines/testing.md`, "Behaviour, not
implementation", keeps the exact text of a refusal out of tests, so they are "not worth a test". In the PR they
belong among the moved code with that class, not outside the task. My own run on the new files gives the same six
(below).

M6 — outside the task's scope. `guidelines/coding-simulation-module.md`, table "Files of this kind", has no row for
`src/browser/sim/knowledge-seen.ts`, which the task Wiedza added. The change adds the four rows *To do* 8 asks for and
leaves this gap as it found it. This was the author's own note.

M7 — inside the task's scope. `src/browser/sim/game.ts:266-268`, the comment over `setProgram` rewritten for
*To do* 6: "It differs where its groups and rules, in their order, with their identities, conditions and actions, or
its counters of identities do". `withCopyProgram` (`src/browser/sim/programs.ts:414-417`) compares whole groups with
`sameData`, so a changed name of a rule group also makes the copy differ and resets the streak. D-131 says this in
its words "changing a rule group". The comment's list leaves the name out, so a reader of the definition the task
asked for may take a renamed group for an unchanged copy. Fix: say "its rule groups, whole, and its rules ...", or
name the group's name. The wording comes from the old comment (`git show 2807feea`) and from `withCopyProgram`'s own
docstring, which share the gap.

## Against the task, item by item

- *To do* 1: met. `src/browser/sim/resurrection.ts` holds `usesAt`, `momentAfter` and `renewalMs` unexported, plus
  `resurrectionHasUse`, `resurrectionAt`, `teamAfterDeath`, `withUsesAt` (the part of `withSaveTime` that brings the
  uses up to date) and `teamAfterFirstCompletion`. `withSaveTime` stays in `game.ts`, writes `saveTimeMs` and calls
  `withUsesAt`, as D-248 and answer 6 give. `src/browser/sim/run-readings.ts` holds `RuleSigns`, `ruleSigns`,
  `nowAndNext`, `nextLine`, `pickedLine` and the cache. The commands stay in `game.ts`. "Questions to settle" 6 is
  kept: `grep` finds no export of `usesAt`, `momentAfter` or `renewalMs`.
- *To do* 2: met. `src/browser/sim/landing.ts` holds `landUse`, `finishUse`, `dropped`, `without` and `Landing`, and
  the minute and the start stay in `run.ts`. A mechanical diff of the moved bodies against the base shows only
  `export` and the generic parameter added.
- *To do* 3: the base has Wiedza (#226), group A (#227) and group B (#228) merged. The boundaries the change adds are
  `safe-moment.ts` and `teamAfterFirstCompletion`. The author's report gives their reasons. The PR text is the
  orchestrator's.
- *To do* 4: met. `grep` for `export {`, `export type {`, `export *` and `export … from` over `src/browser/sim/`
  finds only `types.ts:23` (M2). No importer in `src`, `balance`, `scripts`, `tests` or the `loop2-play` scripts
  uses a moved name from `game.js` or `run.js`. I checked the named imports by typecheck and the tests, and the
  namespace and dynamic imports by `grep`.
- *To do* 5: met; see "Behaviour" below.
- *To do* 6: each of the five comments says what the task asks. `teamAfterDeath`, `resurrection.ts:101-115`, says the
  gear is given back at the death that spends the last use, and both details of D-190's clock. `restart`,
  `game.ts:401-408`, says the general case and why. `setProgram` and `end` say what makes a copy differ (see M7) and
  what keeps a count. `advanceMinutes` says "and no other program". `resurrectionHasUse` says that the moment itself
  counts. The comments follow their functions to their files. Against `### Comments`: they say why where the old
  text did, the decision numbers stand beside reasons, and only M1 and M7 remain.
- *To do* 7: met. The header of `src/browser/sim/now-next.ts:1-4` names `run-readings.ts` and says the types come
  from `now-next.ts`.
- *To do* 8: met. Four rows with status `copy`, and `game.ts` stays `exemplar` (D-35).
- *To do* 9: survivors classified and gaps strengthened in `d3113c99` and `eb2b6410`, before the cut. On the
  classification see M5. My run on the new files gives no survivor the author's table lacks (below).
- Acceptance criterion 1: met. A script that strips every import statement and compares the rest of the 74 files
  the cut touches at `eb2b6410` and at `f4bddf66` found 0 that differ. The same script on
  `0b061a54..eb2b6410` found 10 of 10 differing, which is the positive control. `git diff --name-only f4bddf66 4b01f04d`
  holds no test. The two existing tests that `d3113c99` touches (`tests/sim/death.test.mjs:153`,
  `tests/sim/completion.test.mjs:549`) only gained an assertion; no expectation changed.
- Acceptance criterion 2 (the `progression` measurement): left to the orchestrator, as the handoff gives; not run.
- *Settlements to record*: row 1 at `guidelines/coding.md:343-354` and row 2 at `:328-341` follow
  `.the-way/product-guidelines/template.md`: the fields in order, *Decision* `none`, a reason in one sentence taken
  from the row's source (question 3, and the cut `7dd290d5` of the Need). Row 2 lists "kod, przyrząd balansu,
  skrypty, testy", which spells out the row's "importy". Row 3: see M3.
- *Decisions in play*: D-35 kept (`game.ts` holds the commands; its helpers return state or their own types, which
  D-35 allows). D-425: 0 functions or files over a threshold. D-248 kept. D-25 kept: `sensedHere`,
  `src/browser/sim/run.ts:451-478`, pays `paidNatureEnergy` whenever the energy reaches the price, whatever `sensed`
  reveals, gives practice only with events, and does not go through `finishUse`.

## Behaviour (orchestrator item 3)

By reading, against the base files:

- `advanceMinutes`. `passMinutes` keeps the minute loop line for line: the discovery collected before the pick,
  `discoveryHeld` doing what the inline block did, the program read anew after a discovery, the collection again for
  an attack or a won fight, the order of events, and the break. `runAfterSpan` gives the same fields as the base's
  `endedRun`, in the same order. The base's `if (deposited)` held at every completion, because `tripLoot` always
  returns a list (`trip.ts:121-133`), so the unconditional deposit is the same. The stages run in the base's order
  on one value: deposit, gear (`teamAtRunEnd(..., false)`), solved map, practice paid only without
  `characterCompletedMap`. In the base the last `team:` override spread `current.team`, which already held the deposit
  and the gear, so no write was lost there either; the result is unchanged and no longer rests on that. `ruleCounts`
  counts the same events from the same state, and `discovery`/`paused` take the same values. Every key comes from a
  spread, so the JSON key order of a saved document is unchanged.
- `minuteBeforePick`. `ActivityLeft` starts from the same values the base's locals held (the worn character, the
  regained energy, the world's tiles and fires). Each branch gives the same fields the base wrote, the event order is
  the same (loss, world, finished, then the landing's own events), and `from` of a move reads the worn character,
  whose `at` `wornMinute` (`worn.ts:95-104`) does not touch. `finishUse` keeps the test by identity that gives
  practice.

By a probe: `reports/review-whole-probe-equivalence.mjs` runs the same commands (`newGame`, `createCharacter`,
`setProgram`, `send`, `advanceMinutes` in steps of 1, 7, 60, 13, 240 and 3 minutes, `setPaused`, `settleDeath`,
`settleCompletion`, `withSaveTime`, `end`) on a build of the base and a build of the head and compares the JSON of
every step. It covered 8,342 scenarios and 83,749 steps: every map, 6 seeds, the default program with the starting
Understanding, every reference program of `tests/sim/reference-programs.mjs` with the full Understanding, and the
first map with nothing solved over 20 seeds. Result: 0 differing (`reports/review-whole-probe-out.txt`). The steps
reached 1,133 completions, 445 discoveries, about 7,100 deaths, 1,036 completion settlements (`resurrectionReady`)
and 7,816 fights. Not reached: `resurrectionRenewed`/`resurrectionUsed` (the new character has no practice) and a
landing of „Wyczuj” (no reference program casts it); the focused tests cover those, the sense-renew, death and
completion tests among them. Positive control: the same probe against a copy of the head build with `finishUse`
mutated to never pay a spell's energy gave 3,109 differing scenarios (`reports/review-whole-probe-mutated-out.txt`).
This does not replace the orchestrator's `progression` comparison.

## The author's choices (orchestrator item 4)

- `safe-moment.ts` (`requireSafeMoment`): acceptable. `game.ts` and the clock both need the guard. Left in `game.ts`,
  the two files would depend on each other; moved into the clock, it would put the guard of every moment of D-386
  with the resurrection. WAY-365 allows a third file for definitions both use.
- `teamAfterFirstCompletion` in the clock file: acceptable, and following from answer 6. `settleCompletion` read
  `usesAt`, which the clock file is not to export, so its clock part moved as `withSaveTime`'s did. The behaviour is
  identical to the base by reading.
- Removal of `export { mapRunEnded }` from `run.ts`: required, not only acceptable. *To do* 4 forbids every re-export
  of `run.ts`; the line came after `be1c3c1c`.
- `run-readings.ts` as the name for `ruleSigns` and `nowAndNext`: acceptable; it keeps the two readings of the screen
  together, as *To do* 1 groups them.
- `landUse`/`finishUse` generic over a value holding a landing: acceptable. The type keeps a branch from dropping the
  extra fields (a literal without `...state` is not a `T`), and it removes the second copy *To do* 5 names.

Each pair a move left (`game.ts`→`resurrection.ts`, `game.ts`→`safe-moment.ts`, `run-readings.ts`→`game.ts`,
`run.ts`→`landing.ts`, `resurrection.ts`→`safe-moment.ts`) is a dependency in one direction. That meets WAY-365's
"do not use each other's definitions".

## Trust boundary

`src/browser/sim/saved-game.ts`: the only changed line is `import { mapRunEnded } from "./run-end.js";`, in place of
the same name from `run.js`, which re-exported that very function from `run-end.ts` at the base. The stripped-import
comparison above includes the file and finds no other change, so crafted input at the load is handled exactly as
before. No operation that cannot be undone.

## Structure

`change_file_sizes.py`: `game.ts` 1015→818 lines, `run.ts` 906→750, new `landing.ts` 237, `resurrection.ts` 180,
`run-readings.ts` 132, `safe-moment.ts` 11; no other file grew by more than 2 lines apart from guidelines and skills.
`node tests/quality/eslint-size-rules.mjs` on the head: 0 functions and files over a threshold. The invariant
`function-and-file-size` is not marked violated, and the head names nothing over a threshold, so nothing can be
pushed over. That is why I made no run on the base. No code is left without a user, and no name stopped being true.
The repeat in `loop.ts` is M4.

## Mutation testing of the new files

`node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/resurrection.ts,src/browser/sim/run-readings.ts,src/browser/sim/landing.ts,src/browser/sim/safe-moment.ts"`
ran in a worktree of the head. 378 mutants: 351 killed, 26 survived, 1 without coverage. Log:
`reports/review-whole-stryker-new-files.log`. Each survivor is one the author classified at the base, at its new
line, and I agree with each class:

- `landing.ts:212` `default:` (no coverage): equivalent. Only a combat action reaches it, and outside combat the pick
  refuses one.
- `landing.ts:184` `put === null`→`false`: equivalent. `{...character, ...null}` keeps the content, and „Załóż”
  grows no skill.
- `landing.ts:232` `cost === 0`→`false`: equivalent. Paying 0 only rounds to 1e-6, a grid every energy of the game
  already stands on.
- `resurrection.ts:46` `next === null`→`false`: equivalent. With no next return the spent count is 0.
- `resurrection.ts:92` the identity guard of `withUsesAt`→`false`: equivalent. It gives a team of the same content.
- `run-readings.ts:80`, `:81`, `:100` (2), `:104` (2), `:108` (3), `:112` (2), `:115` (2), `:117` (2), `:125` (16 in
  all): equivalent for the states the game makes. The reasons are those of the author's table for `nowAndNext`,
  `nextLine` and `pickedLine`: `ruleSigns` is null exactly where the run is; an ended run or one under attack returns
  before; `advanceMinutes` never clears the run; after a death or a completion `current` keeps its start, so the last
  check also gives the winner now.
- `safe-moment.ts:7` (5) and `:9` (1): not worth a test, as the text of a refusal (`guidelines/testing.md`,
  "Behaviour, not implementation"); see M5.

## Declined to judge

- `src/browser/sim/types.ts` re-export and the missing `knowledge-seen.ts` row as changes to make in this task: the
  task's *To do* names neither (M2, M6 report them).
- The two copies of the safe-moment guard in `loop.ts`: given to group B by the task's *Out of scope* (M4).

## Checks run

| Check | Command or method | Exit / result |
|---|---|---|
| Head | `git rev-parse HEAD` | `4b01f04d5b83...`, as given |
| Diff and log | `git diff` / `git log 0b061a54…4b01f04d`, full diff read for `src/browser/sim`, guidelines, skill and the added tests; importers checked by script | read |
| Sizes | `python -B .the-way/task-cycle/change_file_sizes.py 0b061a54e8c1df38b42a6d9f5836d9b8c8af4be1 4b01f04d` | 0 |
| Size rule | `node tests/quality/eslint-size-rules.mjs` (head, reviewed worktree) | 0; 0 over a threshold in 656 files |
| Types | `npm run --silent typecheck` (head) | 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0; 0 errors |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` (head, reviewed worktree) | 0; 0 error, 0 warn, 135 info |
| Focused tests | `node --test` over 20 files of `tests/sim` (minute-span-split, death, completion, rule-signs, sense-renew, exploring-reveal, drop, campfire, encounters, time, tutorial, discovery, trip, catch-up, saved-game, simulation-inputs, purity, craft-and-tend, gather, spells-actions) on the author's `dist` built at HEAD | 0; 535 pass, 0 fail |
| Tests changed only by import lines | `reports/review-whole-strip-imports.py eb2b6410 f4bddf66` and, as control, `0b061a54… eb2b6410` | 0 differing of 74; control 10 of 10 |
| Behaviour probe | `node reports/review-whole-probe-equivalence.mjs <base-root> <head-root> <reference-programs.mjs> <out>` on builds of both commits (`node scripts/build.mjs`, exit 0 each) | 0; 0 of 8,342 scenarios differ; mutated control 3,109 differ |
| Mutation | StrykerJS on the four new files, as above | 0; 26 survived, 1 no coverage, all classified |
| Re-exports | `grep -rnE "^export (type )?\{|^export \* |^export .* from " src/browser/sim/` | only `types.ts:23` |

Not run, as the handoff gives: `npm test` (the gate), the `progression` measurement, a Stryker run over whole
`game.ts` or `run.ts`. Nothing but the orchestrator's runs covers the full suite before the request.

Long check (over 15 minutes): the StrykerJS run on the four new files, its first log line at 22:12:08, ended 22:30:20
(18 min 11 s as Stryker reports it). It ran with 4 test-runner processes (`"concurrency": 4` in
`stryker.config.json`), and its initial test run took 3 min 24 s. To shorten it, pass `--concurrency` higher on a
machine with more cores, or limit `--mutate` to line ranges of the functions changed.

## Reaches beyond the handoff

- `.the-way/foundations/decisions.md`, WAY-365 whole: `whole_change.md` names it for moves made because of the
  threshold.
- `.the-way/product-guidelines/template.md` whole, to compare rows 1 and 2 as section 2 of the method asks. I did not
  open `.the-way/product-guidelines/coding/template.md`; see Unread.
- `.the-way/task-cycle/skill/foundation_step.md`, lines 1-50: whether a row the code contradicts is a question (M2).
- D-131, its sentence: what makes a copy differ (M7).
- Code read to check comments and behaviour: `src/browser/sim/programs.ts:15-46` and `:400-440` (`reconcileCounts`,
  `withCopyProgram`), `trip.ts:101-133`, `worn.ts:95-104`, `balance/engine.mjs` and `balance/progression.mjs`
  imports (which simulation functions `progression` exercises: `stepMinute` and, through `stock.mjs`,
  `advanceMinutes`), `tests/sim/reference-programs.mjs` (for the probe).
- `git show 2807feea -- src/browser/sim/game.ts`, the wording before the trim of PR 218 (*To do* 6).

## Working copies

All under `.runs/review-whole/`:

- `wt-head`, a worktree of `4b01f04d`, and `wt-base`, a worktree of `0b061a54`, each with a junction to the worktree's
  `node_modules`. The junctions were removed first (`rmdir`, link only), then `git worktree remove --force` on each
  (exit 0) and `git worktree prune`.
- `mut/`, a copy of the head build with `finishUse` mutated (the positive control), the scripts, the logs and the
  index of decisions.
- The whole directory `.runs/review-whole/` was removed (`rm -rf` by its full path, exit 0). The worktree's
  `node_modules` is intact and `git status` of the reviewed worktree is clean.
- Kept in `reports/` beside this report: `review-whole-probe-equivalence.mjs`, `review-whole-probe-out.txt`,
  `review-whole-probe-mutated-out.txt`, `review-whole-strip-imports.py`, `review-whole-stryker-new-files.log`.

## Unread material

- Decisions of my index read whole: 6 (D-35, D-425, D-71, D-190, D-25, D-248). The index (66 in full, 392 by
  heading) came from the sections "Code rules, exemplars and static checks", "Team, body, death and resurrection" and
  "Discovery and the Understanding", the parts `simulation`, `browser-view` and `balance-tools`, and the decisions
  named by *Decisions in play* and by the `decision:` lines of the added tests.
- Decisions that bear on the change and stayed unread beyond the index (sentence and *Scope*): D-386, D-221, D-123,
  D-122, D-63, D-177, D-193, D-484, D-519, D-308. By heading alone: D-214, D-194, D-489, D-183, D-189, D-136, D-335.
  I judged the completion stages against the base code by reading and by the probe, not against these entries' full
  text.
- Guideline files not read whole: `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`,
  `guidelines/coding-balance-instrument.md`, `guidelines/coding-saved-game.md`. Their parts' files changed by import
  lines only, which I checked mechanically. `.the-way/product-guidelines/coding/template.md` was not read.
- Invariants read whole: simulation-isolation, simulation-inputs, minute-span-split, resurrection-renewal,
  death-settled-once, trip-run-end, exploring-reveal, nature-energy-range, cross-part-imports,
  function-and-file-size. The other invariants of part `simulation` and `every` were read by heading only.
- Glossary entries: none read.
- `.claude/skills/loop2-balance/SKILL.md`: only the headings and the added paragraph.
- `reports/stryker-survivors.md` and the author's two re-run logs: not opened. I took the author's tables in its
  report as the base list and checked them against my own run on the new files.

## Searches not found or unclear

- `.stryker-tmp` is not ignored by `.gitignore` (`git check-ignore` printed nothing for it). That is why I ran
  StrykerJS in a worktree of my own rather than in the reviewed one. Whether the tool keeps it out of `git status` by
  itself is unclear.
- none else.
