# Handoff to the reviewer of the whole change — task `przyspieszyc-pomiar-balansu`

## Delegation and place

You review the whole change of this task as an agent that did not make it, with the method `.the-way/task-cycle/review/SKILL.md` (read it whole; a file it names only when the step that names it comes). The person who requested the cycle delegated intermediate choices to the orchestrator; nothing here is the human's approval. You are read-only on the product: you change no file of the repository.

- Worktree (from its root): `the task worktree`, branch `task/przyspieszyc-pomiar-balansu`. Base `8e70d4b7eaf8d6d980db4b2cced5a9562bf16c69`, head `42d75721`; the range is `8e70d4b7..42d75721`, three commits of the one author (`53b19e1d` code and tests, `5aeaddc9` decision D-488, the skill and `AGENTS.md`, `42d75721` the "Timing" section). One author, no plan, no spec, no slices: your review is the only one of the code.
- Frozen task, read whole: `.runs/task-cycles/przyspieszyc-pomiar-balansu/task.md`. The author's report: `.runs/task-cycles/przyspieszyc-pomiar-balansu/reports/author-report.md` (its evidence is in `reports/author-evidence/`, the outputs of its runs in `reports/*.md`). `cycle.md` and the other files of the record directory are not yours to read.
- Your report: `.runs/task-cycles/przyspieszyc-pomiar-balansu/reports/review-whole-report.md` (first line `PASS <sha>` or `FAIL <sha>`). It is the input of the cycle's scripts; if the harness refuses the write, return it whole as your answer.
- Your directory for working copies: `.runs/review-whole/` of the worktree.
- Answers of step 4: trust boundary — no; irreversible operation — no.
- You select your own foundation and guidelines by the parts of the change (`balance-tools`, `simulation` for `src/browser/sim/skills.ts`, `agent-workflow` for the skill copies and `AGENTS.md`, `product-foundation` for D-488), as `.the-way/elements/common/way_of_working.md` ("Reading the foundation") and `.the-way/product-guidelines/reading.md` give; the orchestrator suggests at least D-438, D-448, D-449, D-379, D-427, D-428, D-429, D-477, D-483, D-488 and the invariants `balance-instrument-threads`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, `instrument-game-agreement`. Decisions: read the index of your selection and state in your report how many you read whole.
- Guidelines the orchestrator names: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`.
- Coverage you must show in the report: each point of the task (1–6), each acceptance criterion, each settlement row of the task (rows 1 and 2) and the answered questions, with how you checked it.

## Things the orchestrator asks you to judge especially

1. **Result identical to the reference.** The reference of a full `progression` run is `git show ec943c0f2b34740eff916efe1e2d652bae04c290:docs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md`; the author's run b output is `reports/after-progression.md` (6 min 36 s). Check by `diff` that the difference is exactly the empty line and the check line (the human's day advisor accepted keeping the empty line, because a line directly under a Markdown table would become a table row; the description will say so). Check the author's claim that every other command (`sweep`, `trace`, `loop`, `campaign`, `check-map`, narrowed `progression` with `--maps`, `--programs`, `--seeds`, `--thing-program`, `--holder-programs`, `--gear`, `--jobs`) prints the same as the base: the base code stands in `.runs/author/base` (a worktree of `8e70d4b7` with built dependencies; the author's, read-only for you) — you may run narrowed comparisons from your own copy; the author's script is `reports/author-evidence/compare.sh`.
2. **`src/browser/sim/skills.ts` (`skillBonus`)** is game code changed for speed, with the same result. The human's advisor asks that you check it separately, by mutation: run StrykerJS on that file by the product's config (`stryker.config.json`, see `package.json` and the testing guidelines for how a mutation run on a range is started) and report mutants and survivors; also read the change for the same order of addition of the same products (floating point sums are order-dependent) and for any behaviour difference over inputs the 1672 simulation tests do not reach.
3. **The third condition (point 5, D-488):** that it matches the task's wording (a rule with an action a branch opens that the built character did not buy; whether the rule fired is irrelevant; sentence under the tables always printed, without naming a branch or a skill; the two tables unchanged), that it is "seen failing" by a test of the change, that the failing run is a real failure of the behaviour (and the test fails on the unfixed code), and that the new decision D-488 follows the decisions' template and its rules (the pair of examples is marked by the author as the cycle's own).
4. **Tuning method (point 4):** the flag `--tuning-seeds` builds, for the tuned map and its opener, the same character as the full measurement; that the claim of "spread" in the skill is stated correctly (two standard deviations of a draw of 100 of 500 seeds, about 9 points near 50 %).
5. **The "Timing" section and the process rule (points 2 and 6)** in both skill copies (they must be byte-identical) and in `AGENTS.md`; the skill's description and size per the product's instruction-file checks; whether claims in the skill now say what holds.
6. **The speed claim:** the author's run a (the unchanged instrument, full `progression`) did not end in 30 minutes and was stopped at 33 min 2 s (no time to compare); run b is 6 min 36 s; narrowed `--maps forestLair`: 13 min 10 s before and 3 min 48 s after. Judge whether the report and the skill state this faithfully. The human's rule: a measurement that is not covered by the start signal does not run; **you may not start any full `progression`, the full `npm test`, or any run expected to take more than about 5 minutes without returning `questions` first**; a Stryker run on the one file is allowed (it is asked for above), and so are narrowed comparisons of a few minutes. Long commands in the background with output to a file under your directory; the harness stops a foreground command after 30 minutes.
7. The searches for other places that state what changed (the author's list is in its report, "Other places that state what changed"): look for ones it missed.
8. Test quality as the testing guidelines give it: the failing run of each new test on the code it must catch.

The reviewer of the whole change reads the full diff of the range.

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

