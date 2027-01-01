# Handoff — the author of the whole change

You act under the delegation of the person who asked for this cycle: intermediate choices are delegated to the orchestrator; ask the orchestrator (end your turn with `questions`) rather than a human.

- Worktree: the task's worktree (branch task/krajobrazy-krain, base 62b15e56e). Work from its root; commit there; do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". The foundation step: `.the-way/task-cycle/skill/foundation_step.md`, with the `SKILL.md` of each element at the path it gives, when you write an entry of that element.
- Frozen task (read whole): `.runs/task-cycles/krajobrazy-krain/task.md`. No spec, no plan. Answers at the start: no trust boundary, no irreversible operation.
- Your directory for working copies: `.runs/author/`.
- Report path: `.runs/task-cycles/krajobrazy-krain/reports/author-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. `cycle.md` and other files of the record directory that this handoff does not name are not yours to read.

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

## What you read

- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; `guidelines/coding-simulation-module.md` if you change a simulation module outside `sim/data/`.
- `src/browser/AGENTS.md`, `.claude/skills/loop2-scene-art/SKILL.md`, `.claude/skills/loop2-play/SKILL.md`.
- Foundation, decisions (`foundations/decisions.md`): D-314, D-316, D-317, D-322, D-349, D-415, D-532, D-551, D-552, D-553, D-555, D-620, D-622, D-835, D-1012, D-1160, D-1161, D-1163, D-1473, D-04. Part map entries `browser-view` and `simulation`. Invariants `browser-view-framework`, `browser-view-token-values`, `simulation-isolation`, `content-identifiers`, `eslint-source-rules`. Glossary terms your text uses.
- The sources the task's Context names by code path. The mockup pictures it names lie outside the repository; you may look at them (read only): the mockups folder in the author's private notes (`pytanie-14a.png`, `krajobrazy-2.png`). Never write that path into a file of the repository or into a commit message.
- Decision numbers of this task: D-1490 to D-1499.

## Constraints from the person who asked for the cycle

- Other sessions work beside you. `loop2-porzadek-podrozy` moves the list `JOURNEY_LANDS` from `src/browser/view/tile-list.ts` to `src/browser/sim/data/lands.ts` (imports change in `journey-page.tsx`, `journey-strip.tsx`, `map-card.tsx`), tidies the scene's memory (`scene-memory.ts`, `scene-fight.ts`, `scene-gathering.ts`) and brings fights onto the scene of a journey. `loop2-ostatnie-mapy-kucharza` takes the save version 53. In files shared with them make the smallest change you can; prefer new code in files of your own. Do not move or rebuild what they move. Name in your report every change in those files.
- Never run the whole test set, nor all of `tests/sim` or `tests/view`, on this computer: run only the test files that concern your change, with `--test-concurrency=2`. The orchestrator orders the full run on GitHub. Do not run the full gate.
- Before every test run and build check that at least 5 GB of memory is free. Run `tests/quality`, `npm ci` and any larger batch of tests in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait for a result with a loop that checks for it, not with a fixed sleep.
- Break code on purpose only while running the test that is to catch it.
- At most one browser at a time, headless, with at least 6 GB of memory free. Split sweeps or comparisons of runs into parts by seeds and run them side by side.
- Public repository: no path to a private note and no absolute path into a commit message or a tracked file.
- Screenshots for the request: every land (Las, Pustkowie, Martwa strefa) and a transition at a border, from the computer and from the phone (360 × 740), shown by the route of `loop2-play`, "Show a screenshot to the human" (D-418), directory `loop2/krajobrazy-krain`; put the embed links in your report. The acceptance criteria also ask you to watch each of the three borders in both directions frame by frame, on computer and phone.
