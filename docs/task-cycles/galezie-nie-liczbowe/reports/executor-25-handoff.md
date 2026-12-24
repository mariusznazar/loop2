# Handoff: executor of Slice 25

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: 80a66590. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-25-report.md`
Your directory for working copies: `.runs/executor-25/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 25 — the lists beside the code know the new files and the new decision

- **Goal:** `stryker.config.json` lists the new test files of `tests/sim/`, which `tests/quality/test_mutation_test_selection.py` asks for and which is red since Slice 4. The table „Files of this kind” of `guidelines/coding-simulation-module.md` gains `src/browser/sim/branch-actions.ts` and `src/browser/sim/attack-cooldown.ts`. `AGENTS.md` and both copies of the balance skill, which stay equal, name D-772 beside D-562 and D-581 among the decisions of the prices of branches. At the end every test file of `tests/sim/` and `tests/view/` runs once, in batches of about 25 files, so that a list nobody named is found; what it finds is repaired in this slice only where it is a list of content, in a file this slice then names in its report, and is reported otherwise. `src/browser/sim/data/skills.ts` is measured and has at most 760 lines of code.
- **Change:** `stryker.config.json` · `guidelines/coding-simulation-module.md` · `AGENTS.md` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `.runs/task-cycles/galezie-nie-liczbowe/task.md:340-340` To do, point 18, the free lines · Foundation entries, row 3 · `foundations/invariants.md:1477-1485` function-and-file-size · `foundations/decisions.md:1355-1370` D-94
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B tests/quality/test_mutation_test_selection.py` · `python -B tests/agent_workflow/test_loop2_balance_skill.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python -B tests/quality/test_function_and_file_size.py` · `npm run build`, then the files of `tests/sim/` and `tests/view/` in batches with `node --test --test-concurrency=2` (before each run at least 5 GB of free memory) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 24 · Foundation entries, row 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Nowe gałęzie siedmiu drzew kosztują po 3 punkty i dają to, co opisuje tabela punktu 1 *To do*. — D-772

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-772 „What do the branches that are no number give in the seven trees, and at what prices?”, as D-498 — D-772

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- function-and-file-size: `foundations/invariants.md:1477-1486`
- D-94: `foundations/decisions.md:1355-1371`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:340-340 — To do, point 18, the free lines

   - **Wyniesienie części `skills.ts`.** Po tym zadaniu plik ma co najmniej 40 wolnych wierszy kodu, czyli najwyżej 760, bo zaraz po nim scala się zadanie 8 i dokłada swoje drzewo (doradca dnia, 2026-12-24). To zadanie wynosi więc do osobnego pliku danych, np. `src/browser/sim/data/branches-of-making.ts`, gałęzie trzech drzew wytwarzania: broni, narzędzi i ubrań (`weaponCrafting`, `toolCrafting`, `clothingCrafting`; w `BRANCHES` od `strongBinding` do `strongShield`, około 135 wierszy). `BRANCHES` włącza je jednym wierszem w tym samym miejscu, więc nazwy, treść i kolejność gałęzi zostają, a gra działa tak samo. W `skills.ts` zostaje około 660 wierszy. Same typy i stałe to za mało: około 30 wierszy. Tych gałęzi nie rusza ani reszta tego zadania, ani zadanie 8, które włącza swój plik na końcu obu list; końce list i tabela umiejętności zostają na miejscu.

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


## Rules of this cycle that bind every agent

- Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator in your return, never to the human.
- Worktree: `the worktree of the task`, branch `task/galezie-nie-liczbowe`. Work from its root. Every other worktree and checkout of this repository is read-only for you; other cycles work in them now. Never run `git stash`.
- The files of `.runs/task-cycles/galezie-nie-liczbowe/` other than those this handoff names are not yours to read.
- Memory of the computer is nearly full. Before every test run and every build check the free physical memory and go on only with at least 5 GB free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`); if it is less, wait and check again. Tests run with at most 2 processes at once (`node --test --test-concurrency=2 <files>`). Do NOT run `npm test` or any other run of the whole gate: CI on the request is the gate. Run focused tests of what you change.
- Browser: at most one at a time, only with at least 6 GB free, headless (no window). Close it when done.
- Do not run a `progression` measurement of the balance instrument; the human gives its start signal later.
- New decisions of this task are numbered D-770 to D-789, and no other number. D-790 and above belong to other tasks.
- After this task `src/browser/sim/data/skills.ts` must keep at least 40 free lines of code under the limit of 800.
- The version of the saved game is one higher than the one on `main` today (29); it is checked again just before the merge, since parallel cycles raise it too.
- The pinned the-way is `.the-way` in the worktree. Name of the other parallel cycles: enchanting (`task/zaklinanie`, merges after this one) and hints of program errors (`task/podpowiedzi-bledow-programu`). Their shared behaviour is written by the cycle merged second, not by this one.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required; write it at the report path given.
- `npm run build` and `npm run typecheck` run directly (outside the queue), only with at least 5 GB free. `tests/quality` checks, `npm ci`, stryker and larger batches of test files go through the queue shared by all cycles: `python .runs/heavy/heavy.py -- <command>`, in the background. A command that has waited long at its start runs an old version of the queue: stop it and start it again; do not interrupt one that already runs. A single test file and the browser never go through the queue.
- Every path you edit lies under this worktree: the main checkout `src` and `.../tests` are not yours.
- Make no junction and no link to `node_modules`. A working copy under `.runs/` has none of its own and `npm run build` fails there; compile it with the parent worktree's `tsc -p tsconfig.browser.json`.
