# Author report — the return step (task podzial-game-i-run)

**Status:** `done`

Branch `task/podzial-game-i-run`, from head `02271471`. One commit: `8e55e6c7` — the file `run-readings.ts` renamed
to `run-readouts.ts` (22 files, +21 / −21: the rename and one line in each of 21 files that name it).

## Foundation compared with the code

### Decisions

Read whole and compared with the code at `02271471`:

- **D-35** — `src/browser/sim/game.ts` stays the exemplar; it holds the commands that take explicit state and return
  state and events (`GameResult`), and the smaller helpers of the new files return their own types
  (`teamAfterFirstCompletion` → `{ team, settlement }`, `finishUse` → a landing). Matches.
- **D-425** — no file of the change over 800 lines of code, no function over 200 (`node tests/quality/eslint-size-rules.mjs`:
  0 over a threshold); no exception added. Matches.
- **D-248** — `withSaveTime` in `game.ts` still writes the save time on a copy on its way to the document, and calls
  the clock's `withUsesAt` for the uses; the state the view holds is untouched. Matches.
- **D-25** — „Wyczuj” pays its energy at its landing whatever it finds (`sensedHere` in `run.ts`), and practises only
  where it reveals; exploring a revealed tile reveals nothing (new test). Matches.
- **D-190** — the clock in `resurrection.ts`: a death on a full stock starts it, a death while it runs leaves it, uses
  return one at a time, the first completion of an unsolved map returns one use with the clock running on
  (`teamAfterFirstCompletion`), the gear kept at a death that spends the last use. Matches.
- **D-71** — the order of the minute is unchanged; the rebuild of `minuteBeforePick` and `advanceMinutes` keeps every
  step and the discovery collected once per minute. Matches (all 1995 tests of `tests/sim` pass, `minute-span-split`
  among them).
- Searched the whole log for the names the change moved or adds (`ruleSigns`, `nowAndNext`, `resurrectionAt`,
  `teamAfterDeath`, `usesAt`, `landUse`, `finishUse`, `minuteBeforePick`, `requireSafeMoment`, `mapRunEnded`,
  `solvingRequirements`, `withSaveTime`, `settleCompletion`, `settleDeath`, `passRealTime`, `advanceMinutes`,
  `game.ts`/`.js`, `run.ts`/`.js`, `now-next`, re-export): only D-35 (above), D-213/D-425 (`saved-game.ts`) and
  D-221's *Verification* ("`advanceMinutes` and `passRealTime` taking the game state and a span alone, the moment of
  a death given to `settleDeath` only"), which still holds. No decision changed.

### Invariants

`simulation-isolation`, `simulation-inputs`, `minute-span-split`: hold (their tests pass; the new files are read by
`tests/sim/simulation-inputs.test.mjs` and `tests/invariants/test_simulation_isolation.py` with no change). No
invariant names a file or function the change moved. None written: the change sets no new rule a task, decision or
the human gave as an invariant.

### Environment facts

None: the change rests on no source outside the product.

### Glossary terms

The glossary term **reading** is "one pass of the browser view in which it reads the browser's clock…". The file I
named `run-readings.ts` used "readings" in another meaning (what the screen reads of the state). Corrected, with no
entry: renamed to `src/browser/sim/run-readouts.ts` (the task's word was „odczyty”), its 19 importers, the header of
`src/browser/sim/now-next.ts` and its row in `guidelines/coding-simulation-module.md` pointed at the new name
(commit `8e55e6c7`). The earlier reports and commit messages keep the old name as records.
Other terms of the change checked against their entries: *copy*, *resurrection*, *completion*, *map run*, *practice*,
*rule group*, *program rule*, *save time* — used in their meanings in the new comments and guideline rules.
Left as they stood (not this change's text): `src/browser/sim/pick-reading.ts`, a file name from before the task with
"reading" in the same other meaning, and "A copy of the state" in the comment of `withSaveTime`, which the task
kept from before and which uses *copy* in its everyday sense, not the glossary's.

### Part map

The part `simulation` claims `src/browser/sim/**`, so the four new files are its; its description ("computes the
game: the game state, the map run, the character's program and the passing of game time…") still fits; its trust
boundaries are unchanged (`saved-game.ts` changed one import line only). No change.

### Projected entries

None: the task carries no projected entry.

### Rows of *Settlements to record* and where each went

- **row 1** → `guidelines/coding.md`, rule `### No re-export in the simulation` (commit `4b01f04d`). Compared: no file
  of the change re-exports; `src/browser/sim/types.ts:23` does, as before the task (the review's Minor finding outside
  the task, not an entry and not mine).
- **row 2** → `guidelines/coding.md`, rule `### Splitting a file along its parts` (commit `4b01f04d`). Compared: the
  cut follows it.
- **row 3** → `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`, section "Changes
  that need a full measurement before the merge" (commit `4b01f04d`). No log entry for any row: rows 1–2 are rules only
  for how to write code (question 2 of the decisions template), row 3 an instruction for how an agent works
  (question 1).

### Choices that bind after the merge

The choices of the change (the four files and what each holds, `teamAfterFirstCompletion`, `withUsesAt`,
`safe-moment.ts`) are locations in the code (question 3 of the decisions template), stated in the code and its
headers and in the table of `guidelines/coding-simulation-module.md`; what binds later work of their kind is rows 1–2.
No entry.

## Other places that state what the change altered

Searched `git ls-files` (`.the-way` left out) for `resurrection.ts`/`.js`, `run-readouts`, `landing.ts`/`.js`,
`safe-moment`, `teamAfterFirstCompletion`, `withUsesAt` outside import lines: the header of `now-next.ts`, the table
of the guidelines and the code itself — all true. Searched for the moved names beside "in/of/from `game`/`run`" in
code comments and test names, and in `game.ts` and `run.ts` for names that left them (`landUse`, `usesAt`,
`momentAfter`, `renewalMs`, `ruleSigns`, `nowAndNext`, `dropped`, `without(`): none left. The name `run-readings`
after the rename: none left in tracked files.

## Checks

| Command | Exit | Note |
|---|---|---|
| `node node_modules/prettier/bin/prettier.cjs --check <the 20 changed .ts/.tsx/.mjs files>` | 0 | |
| `node node_modules/eslint/bin/eslint.js <the same files>` | 0 | |
| `npm run --silent typecheck` | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold in 656 files |
| `npm run --silent build` | 0 | the browser bundle resolves the re-pointed imports of `src/browser/view/` |
| `node --test tests/sim/*.test.mjs tests/view/pick-animation.test.mjs tests/view/pressure-pick.test.mjs tests/view/rule-editor.test.mjs` | 0 | 2062 tests, 2062 pass, 22:40:33–22:42:15 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (no foundation file changed; run for the guideline's path) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

Not run, as the handoff gives: `npm test`, `progression`, a full Stryker run. The other tests of `tests/view` that
load the six renamed-import view files were not run one by one; the typecheck and the build cover the paths.

## Working copies

`.runs/author-return/` (the extracted entries, the list of files naming the old name, the logs of the checks):
removed before returning.

## Unread material

none — the handoff named `return_step.md` (read whole), `foundation_step.md` (read in the change; no entry written
here), the six decisions (read whole now), the rows of the task and the part map's entry for `simulation`.

## Searches not found or unclear

none
