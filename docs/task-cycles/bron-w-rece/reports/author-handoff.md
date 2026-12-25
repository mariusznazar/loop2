# Handoff: the one author of task bron-w-rece

**Delegation.** The user who started this cycle delegates the intermediate choices to you and me; none of them is that person's approval. You do not ask the human; you return questions to me.

**Worktree.** the task's worktree (branch task/bron-w-rece, base f8dab978). Work from its root.

**Method.** .the-way/task-cycle/change/SKILL.md, variant "the whole change as the one author". The foundation step: .the-way/task-cycle/skill/foundation_step.md. You write the code and the foundation entries, and return before review.

**Frozen task.** .runs/task-cycles/bron-w-rece/task.md — read it whole. It was accepted 2026-12-25 and compared with f8dab978. No spec and no plan: the two *Questions carried to cycle* are choices of how, yours to make and to name in your report. Numbers of new decisions: D-930 to D-949.

**Keep the change small.** The human asked for a small task made in as few pieces as possible; do not add what the task does not ask for.

**Answers of step 4.** Trust boundary: no (no file of assets/icons, assets/sprites or assets/sprite-variants is to change; say so in your report if one must). Irreversible operation: none. Rules and numbers of the game and the saved game do not change; no balance measurement of the maps is needed.

**Foundation entries.** Those of *Decisions in play* of the task: D-540, D-720, D-445, D-832, D-311, D-711, D-457 (changed); D-467, D-389, D-446, D-550, D-830, D-831, D-774, D-190, D-710, D-415, D-600, D-554 (kept to); invariants scene-picture-coverage and content-identifiers. Also D-418 (where screenshots shown to the human lie and how the request embeds them), and browser-view-token-values where you touch CSS. Parts touched: browser-view, simulation, agent-workflow (the two copies of loop2-scene-art). Read more by "Reading the foundation" in .the-way/elements/common/way_of_working.md where your work reaches further.

**Guidelines, each whole.** guidelines/coding.md, coding-content-data.md, coding-browser-module.md, coding-node-script.md, testing.md, styleguide-browser-view.md; src/browser/AGENTS.md. To run the game: .claude/skills/loop2-play/SKILL.md. Pictures and movements: .claude/skills/loop2-scene-art/SKILL.md.

**The check of the change in a browser** and its screenshots (the task's acceptance criteria name what the request shows) are yours: .the-way/task-cycle/change/ui_check.md. Put into your report the addresses of the screenshots and the words that embed them, by D-418, since the description of the request takes them from there.

**Limits of this computer (from the human; binding).**
- Before any test run or build, check that at least 5 GB of memory is free.
- Tests at most 2 processes at once.
- tests/quality, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Do not run the full gate (`npm test`) locally; the CI run of the request is the gate. Run focused tests.
- One browser at a time, only with at least 6 GB free, headless (no window).
- `npm ci` of this worktree is done; do not run another.

**Your directory for working copies:** .runs/author/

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

**Report.** .runs/task-cycles/bron-w-rece/reports/author-report.md — it is the input of the cycle's scripts, so write it as a file. It holds what make-change asks, plus the sections **Unread material** and **Searches not found or unclear** (each `none` if none). cycle.md and the other files of the record directory are not yours to read.
