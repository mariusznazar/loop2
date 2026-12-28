# Handoff: executor of slice 35

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 719609ad14d2eb8b0de5659c8eb7ddf63714fa81
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-35-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-35/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 35 — the skill of the scene's art tells of the furnace

- **Goal:** The skill of the scene's art tells, in both copies word for word alike, that `slope8` belongs to „Zbocze — stary piec” and that the pair `morning` with `overcast` is taken in the kind `slope`; that the layout of a map with a furnace keeps the place of `SCENE_FURNACE` clear, held by `tests/view/layout-rules.mjs`; where the picture of the furnace and that of the sword stand; and the file `map-rows-furnace.ts` where the files of the maps are named. No other sentence changes. The sentence that „Idź” and „Idź — ognisko” share a movement names „Idź — piec” too. Since slice 17 the sword has a picture file of its own (`assets/sprites/held-sword.png`): the skill no longer says that all weapons share one. The skill’s list of the walks in the ordinary step (near lines 294–295) names „Idź — piec”. Since slice 27 the skill's list of the slope layouts and of the taken pairs names `slope8` and `morning` with `overcast`, and its list of the files with rows of maps names `map-rows-furnace.ts`, as the same list of `.claude/skills/loop2-balance/SKILL.md` and its copy does. `.claude/skills/loop2-balance/SKILL.md` and its copy, near lines 304–316 and 336–340, still say a craftsman gets the things made at the headquarters on every map; since slice 29 a sword comes only on maps after the first one with a furnace. `.claude/skills/loop2-balance/SKILL.md` and its copy say „39 maps” and „59 programs” in three places; the data now hold 40 maps and 60 programs, and those numbers change too.
- **Change:** `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `guidelines/coding.md` · `foundations/decisions.md:14552-14569` D-622 · `src/browser/sim/data/scene.ts` · Foundation entries, rows 29 and 31
- **Model:** same — raised by the orchestrator: the slice reads close to the window of the cheaper model
- **Risk:** none
- **Checks:** `python -B .the-way/instruction-files/check_instructions.py` · `cmp .claude/skills/loop2-scene-art/SKILL.md .agents/skills/loop2-scene-art/SKILL.md`
- **Depends on:** Slice 34 · Foundation entries, rows 29 and 31

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 29 — D-540 — the sword in the hand on the scene — D-540
- Foundation entries, row 31 — D-622 — the place of the furnace, which the layout of a map with a furnace keeps clear — D-622

## Current ranges of the foundation entries (they hold over the ranges above)

- D-622: `foundations/decisions.md:14574-14594`

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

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
