# Handoff — executor of slice 10

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary-s10`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 10 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-10-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-10/`.
- Memory: run Node tests with at most 3 processes (`--test-concurrency=3`, Stryker `--concurrency 3`); before a whole test directory, a mutation run or a browser, check free memory and, below 6 GB, wait in the background, checking every minute; a background command killed for lack of memory is no test failure — run it again later.

## Working copies (copied word for word)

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

## Notes of the orchestrator

- The branch holds slice 6 (ef698097: the two spells, their empty trees, the refusal) and parts 31 and 33 of the other task; find a named place in code by search, not by a line range. Current ranges in `foundations/decisions.md`: D-548 4580-4597, D-438 6709-6728, D-143 7735-7757, D-144 7759-7828, D-582 8116-8129, D-195 8352-8364, D-493 8708-8723, D-495 8741-8757, D-496 8759-8773, D-497 8775-8790, D-498 8792-8805, D-581 8845-8858, D-120 8931-8972, D-121 8974-9085, D-128 9255-9313, D-249 10950-10976, D-488 14477-14492.
- Other agents work at the same time in other worktrees of this task. Run focused test files only, one at a time, never two builds of your own at once; never the full gate and never the full `progression`. `node_modules` is installed. Red before your change, from unfinished parts 37–39 of the other task: `tests/balance/pieces.test.mjs`, `tests/view/scene-picture.test.mjs`, `repair-pick.test.mjs`; measure others on your slice's base.
- Your worktree is a side worktree, on its own branch; the orchestrator brings your commits to the task branch.
- Row 13 of the plan is D-581.
- Slice 7, made at the same time, brings the branches of the two new trees; your programs need none of them.

## Your section of the plan (word for word)

### Slice 10 — three reference programs cast „Żar” and „Szron”

- **Goal:** Stage 2. `tests/sim/reference-programs.mjs` gains three programs, written once and never tuned to a result, each derived from its model as that model stands: `wastelandDenEmber`, for `wastelandDen`, is `wastelandDenFight` with „Zawsze → Żar” first in the group „Walka”, above „Iskra”; `wastelandDenFrost` the same with „Zawsze → Szron”; `ravineFrostEmber`, for `forestRavine`, takes and does outside the fight what `forestDeepSparkBest` does, and its group „Walka” is „Zawsze → Szron”, „Zawsze → Żar”, „Zawsze → Iskra”, then the strike with the stick and the kick. The actions are `ember` and `frost` of the data. Each has its line in `REFERENCE_PROGRAMS`, `REFERENCE_PROGRAM_MAPS` and, with the branch `strongerSpark` alone, `REFERENCE_PROGRAM_NEEDS`. A mage can hold every item they take. The slice looks whether `fullUnderstanding` in `balance/engine.mjs` still takes every action of the data and the character measured is a mage, and shows with one short run of the instrument on few seeds, never the full `progression`, that each program casts its spells; where not, it reports it. The lists of decisions whose change needs a full measurement, in `AGENTS.md` and in both copies of the balance skill, gain the new entry on the five branches. A test of the balance instrument that counts the programs by hand and fails for that is named in the report.
- **Change:** `tests/sim/reference-programs.mjs` · `AGENTS.md` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:75-79` To do, point 6, the programs · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:264-264` Context, the Understanding of the instrument · `foundations/decisions.md:6706-6725` D-438 · `foundations/decisions.md:14364-14379` D-488 · Foundation entries, row 13 · `balance/engine.mjs:45-75` fullUnderstanding
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression-character.test.mjs` · `npm test -- tests/balance/engine.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/sim/acceptance.test.mjs` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 6 · Foundation entries, row 13

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Treść drzew „Rzucanie czaru Żar” i „Rzucanie czaru Szron” — progi, rzędy, gałęzie-liczby, ceny i skutki, z trzema nowymi rodzajami skutku — jak w punkcie 3 *To do*. — D-581
- Settlements to record, row 9 — Gałęzie, które nie są liczbą, nowych drzew zmieniają działanie skutku, gdy spotka go „Iskra”: „Podsycenie” dokłada podpaleniu turę, gdy „Iskra” trafi płonące stworzenie i go nie pokona, a „Kruchy lód” dodaje 3 obrażenia „Iskry” spowolnionemu stworzeniu. — D-581

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 13 — 13. D-581: what the other five new branches give, and their prices — D-581
