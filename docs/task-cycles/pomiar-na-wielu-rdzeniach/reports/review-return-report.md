FAIL 02c95a8c8130e5a49ca81a7661633791afee0add

# Review of the return step — task `pomiar-na-wielu-rdzeniach`

Range: `afd98ae61c9bfefd2d7345c3b0ca83116980590e..02c95a8c` (commits `f3ff290d`, `02c95a8c`);
`git rev-parse HEAD` in the worktree gives `02c95a8c8130e5a49ca81a7661633791afee0add`, the head given.

## Findings

### Critical

none

### Important

1. **The help of `--jobs` and the docstring of `threadPlan` restate D-483's default as "the logical
   processors", without the qualification the step itself gives everywhere else.**
   - Place: `balance/cli.mjs:141-143` (the help printed by `node balance/cli.mjs help`):
     "default the smaller of the parallelism Node.js estimates (the logical processors) less one and
     the threads the free memory at the start holds beyond …"; `balance/threads.mjs:47`:
     "the computer's `processors`, the parallelism Node.js estimates for it (its logical processors)".
   - What is wrong: the return step changed D-483's binding sentence precisely because the default does
     not count "the computer's logical processors": it counts "the parallelism Node.js estimates for a
     program on the computer". The fact the step adds, `node-os-available-parallelism`, says Node.js
     gives that estimate *instead of* the count of the logical CPU cores of `os.cpus()`. The help and
     the docstring now say the estimate is the logical processors, as a general rule. Only the
     skill qualifies it correctly ("here its 20 logical processors",
     `.claude/skills/loop2-balance/SKILL.md:335`), and so does D-483's rationale ("which is the
     parallelism Node.js estimated there").
   - Why it matters: where the estimate is smaller than the logical processors — a process with
     restricted CPU affinity, a container with a CPU quota — a person who reads the help works out a
     default that the instrument will not use. The help is the instrument's own description for its
     user, and the docstring describes the function that applies the rule. By WAY-263 a file of the
     change that restates an entry the change writes differently, here more narrowly and without
     its qualification, is Important.
   - Evidence: the two lines quoted above, set against `foundations/decisions.md:13373` (D-483) and
     `foundations/environment_facts.md:903` (`node-os-available-parallelism`). The source passage was
     checked: the Node.js 24.17.0 `os.md`, § os.cpus(), says "`os.cpus().length` should not be used to
     calculate the amount of parallelism … Use `os.availableParallelism()` for this purpose".
   - Fix: drop the parenthesis, or qualify it as the skill does, such as "(on this computer its 20
     logical processors)".
   - Contradiction: yes — D-483 (its binding sentence as the step writes it) and the environment fact
     `node-os-available-parallelism`.

### Minor

1. **A blank line is missing after the new fact `node-os-free-memory`.**
   - Place: `foundations/environment_facts.md:911-912`. The `- **Source:**` line of
     `node-os-free-memory` is followed directly by `## npm-lock-peer-dependencies`.
   - Every other entry of the file is separated by a blank line. The heading still renders as a
     heading, since an ATX heading ends the list, and `foundation_check.py` passes, so the gap has no
     effect today.
   - Evidence: the diff of `f3ff290d`; the old blank line now stands before
     `## node-os-available-parallelism`, and nothing stands after the second added entry.
2. **No test and no pair of examples holds the source of the default.**
   - Place: D-483, *Verification* (`foundations/decisions.md:13378`).
   - The binding sentence now names where the default comes from: "the parallelism Node.js estimates".
     The tests of `threadPlan` (`tests/balance/threads.test.mjs:353-374`) pass `processors` in
     themselves. No test and no complies/violates pair would catch a later change that takes
     `os.cpus().length` in `withThreadPlan` (`balance/cli.mjs:687`).
   - The base gave that part neither a test nor examples (it said "the logical processors, as the
     operating system reports them"), so WAY-419 does not make this Important.
   - A pair would close it cheaply. Complies: the default counts from `os.availableParallelism()`.
     Violates: it counts from `os.cpus().length` or another count of processors.

## Against the task and the foundation entries the step writes

- Settlement row 1 (decision): D-483 still holds every element of the row. That is the two modes;
  the smaller of processors less one and (free memory at the start − 4 GB) / 300 MB; at least 1;
  `--jobs N` exactly N, above the budget too, with the warning; and the line of the threads. The
  change of the processor source keeps the human's 19 threads on this computer: `node -e` here gives
  `os.availableParallelism()` 20 and `os.cpus().length` 20, on v24.17.0. Apart from Important 1, the
  code agrees with the sentence: `balance/cli.mjs:687` passes `availableParallelism()`, and
  `balance/threads.mjs:52-59` gives `min(processors − 1, fits)`, at least 1.
- Settlement row 2 (invariant `balance-instrument-threads`): not changed by the step. Its text still
  matches the code; the rename of piece → chunk changes no behaviour. The three citing cases pass
  (check below). No invariant test was changed: the threads test changed only names, comments and the
  title of the default case, which cites D-483 and no invariant.
- The two new facts were checked word for word against
  `https://raw.githubusercontent.com/nodejs/node/v24.17.0/doc/api/os.md`. Each quoted passage stands
  there: lines 43-44, 82 and 151-153 for `os.availableParallelism()` and `os.cpus()`, and line 191 for
  `os.freemem()`. Each fact's statement says no more than its passages. Both are named in D-483's
  *Based on*, beside `node-worker-threads`.
- The human's change of the threshold to 4.5×: I agree that no foundation entry, guideline or skill
  states the threshold. The skill's "Timing" gives measured times only.
- "piece" → "chunk": the word now keeps the meaning D-469 gives it, an item kept piece by piece. A
  search of `balance/` and the tests finds no remaining use of "piece" for a unit of work. The
  exported names `CHUNKS`, `RUN_SEEDS_PER_CHUNK` and `LOOP_SEEDS_PER_CHUNK` have no importer left under
  the old names. The two skill copies are identical (`cmp`, exit 0).
- The glossary entry `overlay` and D-428 and D-429 are untouched by the step and still agree. The step
  writes no file and adds no output.
- Guidelines: `guidelines/coding-balance-instrument.md` already lists `balance/threads.mjs` and
  `balance/worker.mjs`. No rule of the three guideline files is reached otherwise: there is no new
  file, no clock, no write, and no new import.
- No reserved choice is taken. No screenshot is among the commits.

## Declined to judge

- Whether Q-6 to Q-9 of the cycle needed foundation entries, as the author argues in point 5 of the
  author's report: the questions table stands in `cycle.md`, which the handoff keeps from me, so I
  cannot read the questions' own words. Out of scope of this review.

## Checks run

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `npm test -- tests/balance/threads.test.mjs` (builds the game, then 10 cases, the cases of `balance-instrument-threads` among them, on 1, 2 and 3 threads) | exit 0, 10 pass, 0 fail |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | exit 0, 3 tests OK |
| `cmp` of the two skill copies | exit 0, identical |
| `git diff --check afd98ae6..02c95a8c` | exit 0 |
| Manual: the quoted passages of both facts against the downloaded `os.md` of Node.js 24.17.0 | each passage found word for word |
| Manual: `node -e` printing `os.availableParallelism()`, `os.cpus().length`, `process.version` | `20 20 v24.17.0` |

Not run: the full gate, by the handoff. No full `progression` and no run on many threads were
started. Before the threads test, I listed the Node.js processes and the free memory (12.9 GB). The
three measurements running in the background were started by another agent from `.runs/correction-1/`,
and I did not touch them. ESLint and Prettier were not rerun: the step renames identifiers and edits
comments only, and the author reports both as passing.

## Reaches beyond the dispatch

- `.the-way/foundations/decisions.md`, WAY-419, read whole: to grade Minor 2, since the method names
  that decision for a part of a binding sentence with no test or examples.
- `https://raw.githubusercontent.com/nodejs/node/v24.17.0/doc/api/os.md`, downloaded: to verify the
  passages of the two new facts.
- The list of running `node.exe` processes and the free memory, by PowerShell: to make sure the focused
  test would not disturb the measurements running in the background.

## Working copies

- `.runs/review-return/` in the task's worktree held the downloaded `os.md` (`src/os.md`) and the
  output of the checks. It is removed with the whole directory before return.
- No worktree or clone was made. The build of `npm test -- <file>` wrote `dist/`, as the product's
  own tool does.

## Unread material

none

## Searches not found or unclear

none
