# Handoff — the one author of the change (task podzial-game-i-run)

You are the one author of this change, on the strongest class, working from the worktree
`the root of the task's worktree` (branch `task/podzial-game-i-run`, base
`0b061a54e8c1df38b42a6d9f5836d9b8c8af4be1`). Work from the worktree's root. The process root is
`.the-way` (commit `52807c1de54ade1e5e255c543d21555fb4b7aa81`, unchanged by this task).

## Delegation and method

The person who requested this cycle has delegated intermediate choices to the orchestrator; no human is
available during your work. Do not ask the human anything; return `questions` or `returned` as your
method gives them.

Variant of the method: **the whole change as the one author**. Read `.the-way/task-cycle/change/SKILL.md`
whole, and a file it names only when the step or variant that names it comes. You do the foundation step
with your code (`.the-way/task-cycle/skill/foundation_step.md`, read whole when you write an entry) and
return before review. This handoff does not ask you to run the product's gate (`npm test`): its run is
the orchestrator's. Run only the focused checks your own work needs (a single `node --test <file>` of the
tests you touch, `npm run typecheck`, `npm run --silent lint` or the ESLint size rule if the product has
one — read `guidelines/testing.md` and `guidelines/coding.md` for the commands). No full-suite run, no
`progression` run, no Stryker run over the whole of `src/browser/sim/` — the orchestrator holds those, one at a
time. A Stryker run limited to a few functions of one file (`--mutate "file.ts:from-to"`) is allowed
and is how you check the tests you strengthen.

The orchestrator's record, `cycle.md` and the other files of the cycle's record directory are not yours
to read unless this handoff names them. It names: `reports/stryker-survivors.md` (below).

## Task

The frozen task is `.runs/task-cycles/podzial-game-i-run/task-frozen.md`; read it whole. It is the
requirement. Its *Description*, *To do* 1–9, *Acceptance criteria*, *Questions to settle* with their
answers, *Decisions in play* and *Settlements to record* bind you. No spec and no plan exist: the task
settles the design (the split rule, the starting boundaries, the staged `advanceMinutes`, the single
state of `minuteBeforePick`, no re-exports).

Answers of step 4 of the cycle:
- Trust boundary: **yes, by import edits only.** `src/browser/sim/saved-game.ts`,
  `src/browser/sim/previous-programs.ts`, `src/browser/sim/document-checks.ts` and
  `src/browser/sim/program-check.ts` are named as a trust boundary by the part `simulation` of
  `foundations/part_map.md`; where they import `game.js` or `run.js`, re-point the import and change
  nothing else in them.
- Irreversible operation: no.
- Open design choice at start: none. Where you meet one that the task and the foundation do not settle
  (for example, a function the task does not place, and the rule "a function goes to the file with what it
  changes together with" does not decide), make the smallest reversible choice only if it is a choice of
  how to make what the task settles; otherwise return `returned` with no code.

## Order of work (the task fixes it)

1. **Strengthen tests first (task *To do* 9).** The orchestrator ran StrykerJS on `src/browser/sim/game.ts`
   and `src/browser/sim/run.ts` at base with the Node tests of `tests/sim/` (69 min 8 s; 1036 killed,
   7 timeout, 89 survived, 1 without coverage). `reports/stryker-survivors.md` lists each survivor with
   its line, mutator and replacement. For the survivors in code that this task moves or rebuilds —
   `usesAt`, `momentAfter`, `resurrectionHasUse`, `resurrectionAt`, `ruleSigns`, `nowAndNext`, `nextLine`,
   `pickedLine`, `teamAfterDeath`, `withSaveTime`, `settleDeath`, `settleCompletion`, `advanceMinutes`,
   `passRealTime`, `landUse`, `finishUse`, `dropped`, `without`, `minuteBeforePick`, `finishMinute`,
   `startActivity`/`newMapRun` where they are named — classify each as the testing guidelines give
   (a real gap needing an assertion, an equivalent mutant, uncompilable code, or behaviour not worth
   fixing in a test, each of the last three with a reason) and strengthen the test for each real gap
   **before** you cut. Commit this first as its own commit. A test that gains an assertion does so by
   a new assertion or case; the acceptance criterion "no test changes its expectation or check" binds
   the cut and the rebuild, not this step; still, never loosen an existing assertion. Survivors in
   functions the task does not move (for example `requireSafeMoment`, `countStarts`, `programOf`,
   `send`, `createCharacter` outside what the task rebuilds) are outside the task: name them under
   *Defects left uncorrected*-style notes in your report, do not fix them.
   Your report gives the classification of every in-scope survivor, the assertion added for each
   gap, and a Stryker re-run of the changed functions (`--mutate` with the line range of the file at
   that commit) showing each is now killed, with the command and the exit code.
2. **Cut `game.ts` and `run.ts`** by *To do* 1, 2 and 4: the starting boundaries are a starting point; check
   them against the code on this `main` (grouped changes A and B are merged) and where you change or add a
   boundary, say why in your report (the request's description gives it). No file re-exports another:
   remove today's re-exports named in *To do* 4 and re-point every importer — in code, `balance/`, `scripts/`,
   `src/browser/view/`, and the tests — in the same commit as the move. The tests change only their import paths.
   Mind `tests/sim/rules.test.mjs`, `tests/sim/purity.test.mjs`, `tests/sim/simulation-inputs.test.mjs`
   and the invariants tests of simulation isolation: new files must satisfy what they check, and where a
   test lists files of the part by name, the listing takes the new files in the same change (adding a name is
   not changing an expectation; say so).
   Sizes: no file of the split above 800 lines of code, no function above 200, as D-425 and the ESLint
   size rule count them. The goal is headroom (the task: "przed którym zadanie robi zapas").
3. **Rebuild** `advanceMinutes` and `minuteBeforePick` by *To do* 5, with no change of behaviour, "Wyczuj"
   still paying energy at once, also with nothing found (D-25).
4. **Comments** of *To do* 6 (restore the five comments, written fresh, following the rule "Comments" of
   `guidelines/coding.md`; the old wording is at `git show 2807feea -- src/browser/sim/game.ts`, and carries
   obsolete names), and the header of `src/browser/sim/now-next.ts` (*To do* 7).
5. **Foundation step and guidelines**: the table "Files of this kind" of
   `guidelines/coding-simulation-module.md` (*To do* 8), and the rows of *Settlements to record*: rows 1
   and 2 go to `guidelines/coding.md` (use the project skill `the-way-maintain-coding-guidelines` method as
   the task's row names the destination; read its `SKILL.md` and follow how it writes a rule) and row 3
   to `.claude/skills/loop2-balance/SKILL.md`. Update `foundations/part_map.md` if a file the part
   names by name needs it (the part claims `src/browser/sim/**`, so probably not), and run
   `python -B .the-way/elements/common/foundation_check.py`.

Behaviour of the game does not change. `progression` of the base is the identical-twice result
(`.runs/measure/before-1.md`, same bytes as `before-2.md`, 29 maps, none failed); the orchestrator
compares the result after your change with it. Do not run it yourself.

## What to read

Foundation entries by identifier (read through the foundation's index as `elements/common/way_of_working.md`
"Reading the foundation" gives): D-35, D-425, D-248, D-25, D-190, D-71 and the decisions and invariants
linked from them for the part `simulation` (simulation isolation, simulation inputs, the exemplar of kind
`simulation-module`), and the entries about the Wiedza task's `advanceMinutes`/discovery merging that the
index names for `game.ts`. Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`,
`guidelines/coding-simulation-module.md`, `src/browser/AGENTS.md`. `.claude/skills/loop2-balance/SKILL.md`
only for row 3 (and to know what not to run). Code: `src/browser/sim/game.ts`, `src/browser/sim/run.ts`,
`src/browser/sim/now-next.ts`, `src/browser/sim/solving.ts` (the model of a good cut), and what imports them.

Name in your report, under **Unread material**, whatever of this list stayed unread or was read in part.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

Your directory for working copies: `.runs/author/`. (The orchestrator's measurements live in
`.runs/measure/`; do not touch them. `.runs/stryker/` and `.stryker-tmp/` are the tool's own files.)

## Report

Write your full report to `.runs/task-cycles/podzial-game-i-run/reports/author-report.md` (the file is
the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; its name does not start with
`report`). If you are refused the write, return the report whole as your answer. Return its path, your
status, your commits, a one-line check result naming what failed or did not run, your questions and
concerns, each reach beyond this handoff, **Unread material**, and **Searches not found or unclear**
(each thing looked for and not found or unclear, or `none`). Commit as the product's git rules say
(`the user's own git rules file, outside the repository` is the user's rule: messages in English in the form of the
repository's existing commits, `git add` by path, never `-A`).
