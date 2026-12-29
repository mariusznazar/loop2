# Handoff: the one author — wybor-rzeczy-w-regule

The user delegated this cycle's intermediate choices to the orchestrator; no answer of mine is the human's approval.

- Worktree (work only there, run every command from it): the task's worktree, branch task/wybor-rzeczy-w-regule
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Read it whole. The foundation step: read `.the-way/task-cycle/skill/foundation_step.md` whole.
- Stage and boundary: the whole change and its foundation entries, committed; return before review.
- Frozen task (read whole): `.runs/task-cycles/wybor-rzeczy-w-regule/task.md`
- Base commit: 7c87b2e14f434ed34bf33906f3baeb192337af1c. No spec, no plan.
- Project definition of the task (for the two projected entries it carries, see *Decisions in play*): the definition of project 6 in the author's private notes (fingerprint 4e34c308; read-only, never copy its private path into a committed file)
- Mockups, outside git, read-only: .runs/project-refinement/wybor-rzeczy/ of the main checkout, outside git (telefon-wybor.png, telefon-zapas-i-krotki.png, komputer-wybor.png, komputer-zapas-i-krotki.png)
- Answers of the start: trust boundary — no; irreversible operation — no.
- Working copies directory: `.runs/author/`
- Report: `.runs/task-cycles/wybor-rzeczy-w-regule/reports/author-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Read

- Decisions (foundations/decisions.md): D-299, D-325, D-290, D-306, D-118, D-289, D-363, D-486, D-1013, D-1014 and D-28.
- Invariants: content-identifiers, simulation-isolation, program-rule-pick, program-closed-lists, browser-view-framework, browser-view-focus-outline, browser-view-token-values, design-token-contrast, design-token-sources.
- Part map entries: simulation, browser-view. Glossary entries of the terms you use.
- Guidelines, each whole: guidelines/coding.md, coding-browser-module.md, coding-content-data.md, coding-simulation-module.md, styleguide-browser-view.md, testing.md. `src/browser/AGENTS.md`.
- `.claude/skills/loop2-play/SKILL.md` for the UI check in a browser.

## Code starting points (check them, the list may be incomplete)

`src/browser/view/rule-pick.tsx`, `rule-picks.ts`, `item-target-pick.ts`, `src/browser/sim/data/items.ts`; the search of the screen Mapy: `src/browser/view/catalog-lines.ts` and `region-strips.tsx`.

## Parallel sessions

Two other sessions add things to the game's data right now (an iron pickaxe and a breastplate; a small lantern, in the kind Narzędzia). Do not merge or wait for them: give kinds to the things your base holds; the orchestrator merges the target branch once before the request and then has the new things given their kinds. The number of a new decision may change at that merge too.

## Limits of this computer (the user's words, binding)

- Before every test run and build at least 5 GB of memory must be free.
- Tests run in 2 processes always (for `node --test`: `--test-concurrency=2`; same limit for any other runner).
- `tests/quality`, `npm ci` and every larger test batch run in the background through the shared queue: `python .runs/heavy/heavy.py of the main checkout -- <command>`. Never pass `--free`. Wait for a result with a loop that checks for it, not with a fixed sleep.
- Do not run the full gate locally (`npm test`); CI on the request is the gate.
- A browser: one at a time, only with at least 6 GB free, headless.
- `npm ci` of this worktree is already running through the queue (started by the orchestrator); wait until `node_modules/.package-lock.json` exists and do not start a second one.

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
