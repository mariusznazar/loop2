# Handoff — executor-4

You are the executor of slice 4 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 4 alone, commit it, and return.
- Slice base: 98144501e67fdde64d1cc9ad7dd483bee2de58d5
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-4-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-4/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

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

