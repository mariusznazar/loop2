# Handoff to the one author — task `przyspieszyc-pomiar-balansu`

## Delegation and place

You are the one author of this change (agent type `the-way-author`, strongest class). The person who requested the cycle delegated intermediate choices to the orchestrator and, through it, to you; nothing here is the human's approval. The human reviews the request, not intermediate steps.

- Worktree (work only here, from its root): `the task worktree`, branch `task/przyspieszyc-pomiar-balansu`, base `8e70d4b7eaf8d6d980db4b2cced5a9562bf16c69` (`origin/main`). `.the-way` is at `1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178`, the commit the gitlink records.
- Method: read whole `.the-way/task-cycle/change/SKILL.md` (variant: **the whole change as the one author**). A file it names, one beside it included, only when the step or variant that names it comes. The foundation step is `.the-way/task-cycle/skill/foundation_step.md` — read it whole; it points you to each element's `SKILL.md` for each entry you write. The return step (`.the-way/task-cycle/skill/return_step.md`) is a later resumption; do not do it now.
- Product rules: `AGENTS.md` of the worktree root. Git: commit explicitly by path (`git add <path> …`, never `-A`, `.` or `commit -a`); commit messages in English in the style of the repository's log (`type: :emoji: sentence`); do not push; do not touch the main checkout or another worktree.
- Frozen task, read whole: `.runs/task-cycles/przyspieszyc-pomiar-balansu/task.md` (original path is the human's private note; do not copy it into any commit). No spec and no plan exist.
- Answers of the orchestrator's step 4: trust boundary — **no** (`balance-tools` has none); irreversible operation — **no**; open design choice — **none** (the task settles outcomes; the way to reach them — which speed-up, which tuning method — is yours to choose by measurement and to name in your report as a choice of how). If you meet a real open design choice, return `returned` with no code, as your method gives.
- Report: write it to `.runs/task-cycles/przyspieszyc-pomiar-balansu/reports/author-report.md` (its name starts with the role, not with `report`). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); this is the case the harness's refusal of report-like file names leaves open. If the write is refused anyway, return the report whole as your answer.
- Your directory for working copies: `.runs/author/` of the worktree (a checkout of the base for the "before" measurements goes to `.runs/author/base/`; outputs of measurements to `.runs/author/`).
- `cycle.md` and every other file of `.runs/task-cycles/przyspieszyc-pomiar-balansu/` except `task.md` and the path of your report are not yours to read.

## Rule of the human that binds you above everything else

**No full run starts without the human's start signal, which only the orchestrator can obtain.** Full runs are:
1. the full test gate (`npm test` of the whole repository),
2. every full `progression` measurement (29 maps, seeds 1–500), the "before" run of the unchanged instrument and every "after" run,
3. every other measurement that is expected to take more than about 5 minutes — in particular `--maps forestLair` on seeds 1–500 (13 min in the task's data), `check-map` over many programs, and any 500-seed run over many maps.

Before any such run, **stop and return** with status `questions`, naming for each run the exact command, the checkout it runs in, the expected duration and what it is for; the orchestrator tells the human, waits for the signal and resumes you with it. A run that the signal covers is that run only; a new run asks again. Smaller narrowed runs (few maps, few seeds, minutes) you may run yourself — use them to profile where the time goes before asking for a full one, and ask for as few full runs as the work needs, plan them (see "Order of work"). Run each such long command in the background with its output in a file under `.runs/author/` (the harness stops a foreground command after 30 minutes and loses its result), do not run anything else heavy at the same time during a timed run, and report the machine's other load that you could see. A time is read from the command's own start and end, never estimated.

## What you make

The whole task of `task.md`: its points 1–6 (the instrument's speed with the identical result, the "Timing" section of the skill in both copies, the cause of the Martwa strefa difference on seeds 1–100 named, the fixed tuning method of the skill, the third condition of `progression` with its always-printed line and the new decision, and the process rule for changes of practice, branch prices, healing and reference programs in the skill's two copies and in `AGENTS.md`), its acceptance criteria and its answered questions. Note what the task says binds the outcome:

- the output of a full `progression` run is, after the change, identical to the reference **character for character** except the one new line of point 5; the reference is `docs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md` at commit `ec943c0f2b34740eff916efe1e2d652bae04c290` (read it with `git show ec943c0f2b34740eff916efe1e2d652bae04c290:docs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md`; the data and code of the base give the same result as the commit where it was measured, as the task's Context says);
- every other command of the instrument whose code you touch, with the same flags, prints the same result as before (compare the unchanged instrument at the base, in `.runs/author/base/`, against yours, on narrowed runs that are cheap, and on the full ones the signal covers);
- the instrument's invariants stay: `balance-instrument-threads`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, and the output stays the same whatever the number of threads;
- a change of the default number of threads is a change of decision D-483;
- start by measuring what gives the gain (more threads, memory of results of maps measured before, omission of measurements whose result enters no table); nobody has measured it. Report each measured way with its time.
- if the full measurement of 29 maps does not come down to 15 minutes without a change of the result, do not trade the result for the time: finish the other points, and say so in the report with the times each measured way gave (the cycle then stops at a draft request with them).
- the third condition of point 5 must also be seen to fail: the task's acceptance criteria ask that the condition was **seen failing** a map whose best program has a rule of a branch its built character did not buy; show it by a test of the instrument (a fixture or an overlay, as the repository's testing guidelines settle) and report the failing and passing runs.
- where the condition fires on a map of the game today, you change no data and no program; you stop at it and report the map and the rule (the task's third acceptance criterion).

Keep the decision(s), part-map line and other entries the foundation step lists (rows 1 and 2 of the task's *Settlements to record*; row 2 goes to the skill copies and `AGENTS.md`, not to an entry).

## Order of work (recommended)

1. Read, then profile the unchanged instrument on narrowed runs (where does `progression` spend its time: the second measurement of a map with the opener's character in `withOpenerOf`, the stock runs of `programStock`/`stockOnMap`, threads, repeated measurement of the same map by the same program?).
2. Find the cause of the Martwa strefa difference on seeds 1–100 (task point 3) by narrowed runs, before designing the tuning method; the cause may be the same thing as the one you speed up (for instance a different character built for the map, a different stock, or best programs chosen on 100 seeds).
3. Make the change, with the tests the guidelines require (read the test guidelines whole before writing any test).
4. Plan and ask for the full runs at once, in one return if possible: (a) the instrument at the base, full `progression`, (b) the changed instrument, full `progression`, one after the other in the same conditions, and also the narrowed `--maps forestLair` for the "Timing" section before and after; (c) the full test gate of this repository, last, on the tree you finish with — it is the final gate where CI is not (CI runs on the request, so the gate on your own system runs only where the cycle asks).

## What you read (selected by the orchestrator)

Foundation entries, each whole (the decision log is large: read each decision by its heading, from the heading to the next heading; the log is `foundations/decisions.md`): D-438, D-448, D-449, D-379, D-427, D-428, D-429, D-468, D-477, D-483, D-437 (the exemplar file of the balance code), D-465 and the other decisions of the section "Balance measurement" that bear on what you change; the invariants `balance-instrument-file-writes`, `balance-instrument-repeatability`, `balance-instrument-threads`, `instrument-game-agreement` and `first-map-balance` (`foundations/invariants.md`, each `##` entry whole); the part map's parts `balance-tools`, `agent-workflow` and `product-foundation` (`foundations/part_map.md`) and `foundations/glossary.md` (short). Write the decision(s) through `.the-way/elements/decisions/skill/SKILL.md`, as the foundation step gives, and use `python -B .the-way/elements/common/decision_index.py --output .runs/author/index.txt …` to select as `elements/common/way_of_working.md` ("Reading the foundation") gives.

Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.

The skill of the instrument, whole, before you change it, both copies being the same file (diff them): `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`. Where the skills' conventions matter (the skill is a skill file of the product), read `.the-way/instruction-files/` rules as the checks `python -B .the-way/instruction-files/check_instructions.py` enforce. `AGENTS.md` is the product's instruction file you add a rule to (point 6) — keep it short; `check_instructions.py` runs in the one command.

Code to read whole before you change it: `balance/progression.mjs`, `balance/cli.mjs`, `balance/check-map.mjs`, `balance/threads.mjs`, `balance/worker.mjs`, `balance/character.mjs`, `balance/engine.mjs`, and the tests `tests/balance/progression*.test.mjs`, `tests/balance/cli.test.mjs`, `tests/balance/threads.test.mjs`, `tests/balance/check-map.test.mjs`; plus the reference programs `tests/sim/reference-programs.mjs` (the file you must not change to make a condition pass).

Search the whole repository for other places that state what you alter (a count, a time, a flag, a command's output, the wording of the "Timing" section) — `make-change` section 1 gives the search — and change them.

## Checks you run yourself

The authors' focused checks as your method gives them: the tests of the balance instrument (`node --test tests/balance/*.test.mjs`), the invariant tests by name, typecheck/build/lint/format for the files you change (see the commands in `package.json`), `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`. Not the full `npm test` (see the rule above). Environment: run `npm ci` in the worktree first. Cite each check with its command and exit code in the report.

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

Note for this task: your outputs of the full measurements (the `--out` files of "before" and "after") are evidence the report needs; keep them under `.runs/task-cycles/przyspieszyc-pomiar-balansu/reports/` beside your report (they are not committed: the instrument's results do not enter the repository, D-429 — do not write any of them under a tracked path). Remove `.runs/author/base/` before you return at the end; when you return with `questions` for a start signal, leave it standing and say so.

## What the report holds

As your method gives (status first line, commits, checks with commands and exit codes, own-work check, reach, **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, working copies). In addition for this task: for each measured way of speeding up, its time and result against the reference; the cause of the Martwa strefa difference with the evidence; the chosen tuning method and its measured share against the full measurement (within the spread the skill gives); the third condition's failing and passing runs; every map the condition fires on today (or `none`); and every full run you asked a start signal for, with its command and the result.
