# Handoff: one author of the whole change

You are the one author of this change in a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; no answer of the orchestrator is the user's approval.

## Where and how

- Worktree (work only here, run everything from its root): ``, branch `task/reguly-bez-skakania`, base `fb2698582`. `npm ci` was already run by the orchestrator in this worktree (check `node_modules` before you run it again).
- Method: read `.the-way/task-cycle/change/SKILL.md` whole. Your variant: "the whole change as the one author". The foundation step is yours too: `.the-way/task-cycle/skill/foundation_step.md` (read it whole).
- Stage boundary: make the change, its tests and foundation entries, commit, write your report, return. No review, no request, no return step yet, no full gate (`npm test`): the gate runs in CI on the request.
- Frozen task (read whole): `.runs/task-cycles/reguly-bez-skakania/task.md`. No spec, no plan. The move of the pin carried no checks.
- Trust boundary: no. Irreversible operation: no.
- Report file: `.runs/task-cycles/reguly-bez-skakania/reports/author-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). Do not read `cycle.md` or other files of the record directory.
- Your directory for working copies: `.runs/author/`.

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

## Rules of this computer (the user's, binding; other sessions run beside you)

- Before every test run and every build check that at least 5 GB of memory is free.
- Run tests in 2 processes. Wait for a result with a loop or the harness's notification, never a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (run from your worktree root).
- A trial break of the code (to see a test fail) runs only with the test that is to detect it.
- Do not run the full gate locally.
- At most one browser at a time, only with at least 6 GB of memory free, headless.
- Parallel branches: `task/porzadek-po-walce` also changes `src/browser/view/rule-row.tsx` (the `turnOfRule` import only) and `foundations/decisions.md` (another decision). Keep your changes there as narrow as the task needs; the orchestrator merges `main` before the request.

## Read

- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`; `.claude/skills/loop2-play/SKILL.md` for the browser. The styleguide's example of the order of work is an example.
- Decisions of `foundations/decisions.md`, by identifier: D-93, D-288, D-293, D-305, D-308, D-309, D-310, D-334, D-335, D-396, D-1147, D-1263, and for the screenshots D-418 and D-419. Select further ones by "Reading the foundation" in `.the-way/elements/common/way_of_working.md` if your work needs them.
- Invariants of `foundations/invariants.md`: browser-view-focus-outline, browser-view-token-values, design-token-contrast, design-token-sources, function-and-file-size, prettier-source-format, eslint-source-rules, tracked-file-private-paths.
- Mockups (look at them; variant A is the model): `the directory of the mockups in the author's private notes` — `telefon_wariant_a.png`, `komputer_wariant_a.png`, `telefon_funkcja.png`, `komputer_funkcja.png`, `telefon_dzis.png`, `komputer_dzis.png`, `telefon_wykrzyknik.png` (variant a).

## Foundation

The task's *Settlements to record* rows 1–4 are decisions D-1370, D-1371, D-1372 and D-1373 (numbers free on `main`, whose highest is D-1300); its *Decisions in play* say which decisions change (D-1147, D-293 for the phone, D-288 gains the reason in the editing).

## Screenshots before and after

The request's description must show, for phone (360 × 740) and desktop (1280 × 720), the screen before the change and after it: the program on the map screen in a fight with the same program (a long reason, plaques and a folded function), and what else shows the change (the reason in the open editing, the Programs screen where it changed). Take the "before" ones first, from the unchanged base, before you edit (a build of this worktree while it is still unchanged). Push them as D-418 and D-419 give: repository `mariusznazar/screenshots`, directory `loop2/reguly-bez-skakania/`, branch `loop2/reguly-bez-skakania`, never `main`; keep its clone in your working directory. Give in the report each image's embed line with the commit. Also measure, at both sizes, that every row without "!" keeps its height before, during and after a fight (acceptance criteria), and give the numbers.

## Questions

Ask the orchestrator by returning `questions`; do not ask the human and do not send messages to other sessions.
