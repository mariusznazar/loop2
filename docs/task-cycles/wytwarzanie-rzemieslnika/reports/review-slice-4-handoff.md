# Handoff — review-slice-4

You are the reviewer of slice 4 of one task cycle of the-way; you did not make the change. The person who requested
the cycle delegated intermediate choices to the orchestrator; send questions back to it, never to a human.

- Worktree (run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/review/SKILL.md — read it whole. Read-only.
- Range to review: 98144501..704eff83
- The author's report: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-4-report.md
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md. Spec: none. The slice's section of the plan and the task passages are copied below; do not open plan.md.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-slice-4-report.md (input of the cycle's scripts: write it as a file).
- Your directory for working copies: .runs/review-slice-4/
- cycle.md and other files of the cycle's record directory are not yours to read, apart from those named here.
- Trust boundary of this task: src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json — check crafted input at the boundary this slice touches. Irreversible operation: none.
- Node tests may run in the background, one run at a time; do not run the full gate; no full progression measurement. The mutation run (StrykerJS) does not start with the project's settings; choose its tests by hand if you use it.

## Working copies (copied from the cycle)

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


## Your section of the plan (word for word)

### Slice 4 — the libraries GitHub warns about, within what their parents accept

- **Goal:** Every library of an open Dependabot alert that can be raised within the version ranges its parent packages accept is raised in `package-lock.json`; `package.json` and every parent package stay as they are, no override is added. `gh api "repos/mariusznazar/loop2/dependabot/alerts?state=open"` lists the alerts. At the plan's base there were 29: `tar`, `undici`, `minimatch`, `glob`, `promzard`, `cross-spawn`. The planner's reading of the tree: `cross-spawn` 7.0.6 can go to 7.1.1 within the ranges of `eslint`, `execa` and `cross-env`; most of the others lie bundled inside `npm@12.2.1`, a dependency of a dependency, where no range reaches them, and `promzard` has no corrected version. The report lists each alert with what became of it, closed or not and why, for the description of the merge request. The scene branch changes the same file, so a merge conflict in it is resolved by taking main's file and repeating the raise.
- **Change:** `package-lock.json`
- **Read:** `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:126-126` To do, point 13 · `foundations/invariants.md:467-475` introduced-npm-vulnerabilities · `foundations/invariants.md:567-575` dependency-audit-refusal · `package.json` · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** trust boundary — `/package-lock.json`
- **Checks:** `npm ci` · `npm ls cross-spawn undici tar minimatch glob promzard` · `npm audit` before and after, compared · `git diff --stat` names the lockfile alone · `npm test -- tests/sim/hex.test.mjs`
- **Depends on:** none

## Passages of the task your section reads (word for word)

### task.md lines 126-126

13. Przy okazji, bez związku z rzemieślnikiem: cykl podnosi biblioteki, o których GitHub ostrzega w repozytorium (`gh api repos/mariusznazar/loop2/dependabot/alerts?state=open`; 2026-12-22 było 29 ostrzeżeń: `tar`, `undici`, `minimatch`, `glob`, `promzard`, `cross-spawn`), w granicach wersji, które przyjmują ich pakiety nadrzędne. Ostrzeżenie, którego nie da się tak zamknąć, cykl wymienia w opisie prośby o scalenie i nie zmienia dla niego pakietu nadrzędnego.

