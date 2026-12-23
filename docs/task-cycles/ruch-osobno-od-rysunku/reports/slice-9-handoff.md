# Handoff — slice 9

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 8fce4f63. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-9-report.md
- Other sessions on this machine use browsers too: check free memory right before you open yours (at least 6 GB free, else wait and check each minute), keep one browser at a time and close it at once. the three.js trial copy beside the repository is read only.
- The branch holds merges of task 2 (the drawings page), which also changed how the scene loads pictures; a differing pixel caused by task 2 is reported, not mended.
- Stage files by explicit paths, never `git add -A`.
- Your directory for working copies: .runs/executor-9/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 9 — the game looks as before, pixel by pixel

- **Goal:** It is shown once that not one pixel of the scene differs between commit fe5dce56 and the branch: for the mage and for the craftsman, at 336 × 152 px and at 672 × 304 px, at the same instant of the same state, for standing, walking, bending toward the right and toward the left, a fight, a death and Otulina. Both builds are drawn by the same browser on the same graphics card, one browser at a time and only with at least 6 GB of memory free, closed at once. The way is the maker's: the held clock of the play skill, or a page of its own directory that draws both builds from the same composed states. The comparison counts differing pixels and is itself shown to see a difference, by one made on purpose. The working copy of the old commit stands in the agent's directory and is removed. The report holds the table of cases with the counts and the name of the renderer. Where a pixel differs, the slice mends the cause in the files of *Change* with no other behaviour changed; where none does, it changes no file. No comparison stays in the repository as a test (D-87).
- **Change:** `src/browser/view/scene-timeline.ts` · `src/browser/view/stage-things.ts` · `src/browser/view/scene-memory.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1715-1758` The screen of a map run · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:39-52` Constraints · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:62-64` Acceptance criteria · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `src/browser/view/stage.ts` · `tests/view/scene-timeline-fixture.mjs` · `foundations/decisions.md:1213-1227` D-87 · `foundations/decisions.md:12764-12843` D-349
- **Model:** same — it needs a sound measurement across two builds and a judgement where a pixel differs
- **Risk:** none
- **Checks:** the comparison itself: 0 differing pixels in every case, and more than 0 in the made-up difference · `git status --short` empty where nothing had to be mended · `git worktree list` without the working copy
- **Depends on:** Slice 5 · Slice 6 · Slice 7 · Slice 8

## Working copies (word for word from the cycle's rules)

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
