# Handoff: author, the whole change

You are the one author of this change. The person who requested the cycle delegated intermediate choices to the orchestrator.

- Worktree (work only here): `the task's worktree`, branch `task/zakladka-mapa-na-telefonie`, base `fb2698582`.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant is "the whole change as the one author". Foundation step: `.the-way/task-cycle/skill/foundation_step.md`.
- Frozen task (read whole): `.runs/task-cycles/zakladka-mapa-na-telefonie/task.md`. Spec and plan: none.
- Two questions at start: no trust boundary, no irreversible operation.
- Your directory for working copies: `.runs/author/`.
- Report path: `.runs/task-cycles/zakladka-mapa-na-telefonie/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, except this handoff and `task.md`.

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

## What to read

- Decisions, whole: D-515, D-276 (both change), D-346, D-19, D-311, D-396, D-1100, D-282, D-370, D-418 (where screenshots lie). The task settles one new decision, D-1420; write it and change D-515 and D-276 as the foundation step gives.
- Invariants in `foundations/invariants.md`: `terrain-drawing-numbers`, `map-run-layout`, `browser-view-token-values`, `browser-view-focus-outline`, `prettier-source-format`, `eslint-source-rules`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; `src/browser/AGENTS.md`.
- Skills as files: `.claude/skills/loop2-play/SKILL.md` (to run the game and take screenshots; also edited by this task).
- Mockups (variants 1 a and 2 a): `the mockups' folder in the author's notes`.

## Instructions of the requester

- The name of the new tab („Teren”) may still change at the requester's wish: in the product code write the word in one place and let the tab label and the discovery hint take it from there. Name in your report every other place that would have to change with it (tests, documents).
- A parallel branch `task/reguly-bez-skakania` changes `foundations/decisions.md` and `guidelines/styleguide-browser-view.md` in other places. Change only what this task needs there.
- Screenshots of the phone layout (360 x 740) go to the request: at least the tab „Teren” with a marked tile and the tab „Plecak”, stored where D-418 gives. Name their addresses in the report.

## Limits of this computer

- Before every test run or build, check that at least 5 GB of disk are free.
- Run tests in 2 processes (`LOOP2_INVARIANT_PROCESSES=2`, Node `--test-concurrency=2`).
- Wait for a result with a loop or the harness's notification, never a fixed long sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python the shared queue script of the main checkout -- <command>`.
- Do not run the whole gate (`npm test` with no file) locally; CI on the request runs it. Run the focused test files of your change and the quality checks.
- Break code on purpose only together with the one test that is to detect it.
- One browser at a time, headless, and only when at least 6 GB of memory are free.
