# Handoff — executor of slice 33

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 33 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-33/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-33-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.
- **Every new `tests/sim/*.test.mjs` file** goes into the list `tap.testFiles` of `stryker.config.json` in the same slice, which then holds that file beyond its *Change*; do not turn the list into a pattern.
- **Where you edit:** only files under ``. An absolute path that begins `src` or `.../tests` is the main checkout and is never written.
- **Where the report goes:** into the record of this worktree, `.runs/task-cycles/wydobycie-rzemieslnika/reports/`, never under the main checkout's `.runs/`.
- **Test processes (changes the limit of 2 given at the start):** with at least 10 GB of memory free, a run of many test files goes in 6 processes, `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6 …`, one such run at a time; with less free it stays at 2. At the first such run watch the memory: if free falls below 4 GB, or a test fails for time or memory, go back to 3 and say so in the report. Wait for a result with a loop that ends as soon as the test does, not with a fixed `sleep 200`, and meanwhile do what does not depend on the result. The set of tests does not change.
- **node_modules:** do not install them in a working copy that you later remove (the human's rule: nobody deletes node_modules); where a base run needs such a copy, leave the copy and name it as left.

## Your section of the plan, word for word

### Slice 33 — the measurements before the merge, and the two skills that tell what changed

- **Goal:** The state to be merged is measured and the entry on what sharpening means is written from the results. (1) One quick `progression` of every map, `measurements/progression-after.md` in the cycle’s record directory `.runs/task-cycles/wydobycie-rzemieslnika/`: each „Can be solved” and „Harder than the opener” is `yes` and the line under the second table names no map; the pickaxe changes no curve, but the new tree, the prices and the reference programs ask for it. (2) The mage’s maps compared with `measurements/progression-base.txt`, the kept full measurement of the base’s numbers, by the numbers — the second table, the sentence on the stocks and each map’s best line, which the quick and the full measurement give alike; the fingerprints differ: best program, best share, practice and stock of each map measured with the mage are the same; a difference is a fault and not a new expectation. (3) A pair with a margin under 20 measured again on the seeds 501–1000. (4) The comparisons of slice 27 and slice 29 repeated on the final numbers where a number changed after them. Then Foundation entries, row 4 is written: on a map with ore sharpening wins over no sharpening and over new pickaxes for the characters the results show, for the gully and, where it stands, its rung. The results the request needs are collected in `trial/results.md`. A map that fails follows the rule for such failures: the smallest change of the numbers this change brought, then this slice again; numbers of present maps never change. The human’s rules for heavy work hold: every run goes through `python .runs/heavy/heavy.py -- <command>`, in the background, with at least 5 GB of memory free and at most 2 worker processes; no full gate. The seeds are split into independent groups run in parallel, at most 2 processes at once, and the script is first checked on a few runs. What a check did not run is said, never counted as a pass. Where slice 29 dropped the rung, D-466 names one new map, and this slice corrects it. Last, the skills of the agents tell what changed. The skill of the balance instrument tells in both copies, word for word alike, the maps with ore in the order, the number of reference programs, the stock of ore for the mage of slice 25 with its known limit, and the mark of maps where things of ore do not count of slice 24; the skill of the scene’s art the room for eight props in place of seven and the free layouts and pairs left in the kind `slope`. Where slice 29 dropped the rung, the texts name one map. No other sentence changes. From slice 20: the scene-art skill and its `.agents` copy name only `map-rows-orders.ts` (about line 550) and room for seven props (about line 564); both now have the maps with ore and an eighth prop. From the review of slice 23: the scene-art skill (both copies, about lines 478-487) still says a variant's folder is named by the data key and leaves out held things.
- **Change:** `foundations/decisions.md` · `.runs/task-cycles/wydobycie-rzemieslnika/measurements/progression-after.md` · `.runs/task-cycles/wydobycie-rzemieslnika/trial/results.md` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `foundations/decisions.md:6846-6867` D-438 · `foundations/decisions.md:6869-6888` D-448 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:128-134` Acceptance criteria, the comparisons · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:136-136` Acceptance criteria, Wyniki map maga · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:489-489` Settlements to record, K7 · `.claude/skills/loop2-balance/SKILL.md:460-529` The quick and the full measurement · `.claude/skills/loop2-balance/SKILL.md:595-723` Changes that need a measurement before the merge, Threads, Where results go · `foundations/decisions.md:15014-15030` Balance measurement, the section the entry goes into · `foundations/decisions.md:6937-6952` D-466 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:61-84` 3 and 4. The stock of ore and the mark · `foundations/part_map.md:145-162` agent-workflow · Foundation entries, row 4
- **Model:** same — measuring and comparing by written rules
- **Risk:** none
- **Checks:** `npm run --silent balance -- progression --jobs 2 --saved .runs/pomiary/saved --out .runs/task-cycles/wydobycie-rzemieslnika/measurements/progression-after.md` · the comparison with the base · `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `git diff --no-index --stat .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` and the same for the other skill, both empty · `python -B -m unittest discover -s tests/agent_workflow -p "test_*.py"`
- **Depends on:** Slices 1, 25, 28, 29 and 32

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — new: sharpening counts on a map with ore; written in slice 42 from the final measurements — no entry

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-466: foundations/decisions.md:6918-6933
- D-438: foundations/decisions.md:6827-6848
- D-448: foundations/decisions.md:6850-6869

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
