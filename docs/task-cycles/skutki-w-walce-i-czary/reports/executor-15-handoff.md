# Handoff — executor of slice 15

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary-s13`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 15 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-15-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-15/`.
- Memory: run Node tests with at most 3 processes (`--test-concurrency=3`, Stryker `--concurrency 3`); before a whole test directory, a mutation run or a browser, check free memory and, below 6 GB, wait in the background, checking every minute; a background command killed for lack of memory is no test failure — run it again later.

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

## Notes of the orchestrator

- Your worktree is a side worktree at 6e917033 (this task merged with a433af13 of the task `wytwarzanie-rzemieslnika`, which holds `main`), on its own branch; the orchestrator brings your commit, if any, to the task branch. `node_modules` is installed.
- The merge into `main` that *Depends on* names has not happened: the day advisor, who answers for the human, decided that slices 14–16 do not wait for it.
- All Node tests of the merged state run in the background at the start of your slice, in the task worktree; write the script and make the trial on a small set meanwhile. Start the full sets only when no `node --test` process runs on this computer. Use at most 4 worker threads, and watch the free memory (at least 6 GB).
- Rows of the plan: 4 is D-140, D-144 or their neighbours, 13 is D-581.

## Your section of the plan (word for word)

### Slice 15 — the calculation of the fights shows where each new spell is the best

- **Goal:** Stage 4. A script under `.runs/`, which git does not track, calls the game's own `resolveCombat` and gives the two tables of To do, point 7, with the programs, states and ways of picking the best program exactly as that point sets them. First table: creature × state S0 and S1 × four sets of programs, with the lost health, the spent nature energy and the best program. Its condition: for „Żar” and for „Szron” there is a creature and a state in which the best program with that spell loses less health than every program without it, or as much for less nature energy. Second table: creature × weapon × set of actions × branches, for „Parowanie”, „Podcięcie” and „Kontra”, with no condition, and one sentence saying which fight becomes clearly easier. Where the condition holds, no tracked file changes. Where it does not, the numbers of the new spells change by the smallest change until it does, with the tests and the sentences of the decisions that hold them named for the orchestrator; where no numbers do, the slice stops with the tables and the question. The report gives both tables, the share of each new tree the points buy, and the health the bear takes from the mage with three points in both trees and three ranks of „Mocniejsza iskra”, which the request for the merge quotes. The calculation is repeated after any later change of those numbers. No test and no foundation entry comes of it. The first table has several million programs a pair of creature and state, so the script counts on several threads and is run with no other measurement or test beside it; a trial on a small set comes first.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/data/skills.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:85-98` To do, point 7 · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:124-125` Acceptance criteria · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:81-81` To do, point 6, the order of the changes of numbers · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:259-260` Context, the model's results · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:272-288` Context, the trial of the second table · Foundation entries, rows 4 and 13 · `foundations/decisions.md:8695-8708` D-498 · `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/data/creatures.ts`
- **Model:** same — a wrong set of programs gives a table that looks right
- **Risk:** none
- **Checks:** the script on the full sets, in the background, twice with one result for a sample · its results for today's spells beside those the task gives (the bear in S1: 60 without both new spells) · where a number changed, `npm test -- tests/sim/effect-spells.test.mjs` and `npm test -- tests/sim/effect-branches.test.mjs`
- **Depends on:** Slice 9 · Slice 10 · Slice 13 · the merge of `main` with `wytwarzanie-rzemieslnika`

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Mag używa w walce także „Żaru”, który podpala stworzenie — 3 obrażenia na turę przez 4 tury stworzenia — i „Szronu”, który spowalnia je na 4 tury; żadnego z nich nie da się rzucić, póki trwa jego skutek, a „Zawierucha” rzucona znowu odświeża ogłuszenie jak dziś. — D-144, D-582
- Settlements to record, row 8 — Treść drzew „Rzucanie czaru Żar” i „Rzucanie czaru Szron” — progi, rzędy, gałęzie-liczby, ceny i skutki, z trzema nowymi rodzajami skutku — jak w punkcie 3 *To do*. — D-495, D-496, D-497, D-581
- Settlements to record, row 9 — Gałęzie, które nie są liczbą, nowych drzew zmieniają działanie skutku, gdy spotka go „Iskra”: „Podsycenie” dokłada podpaleniu turę, gdy „Iskra” trafi płonące stworzenie i go nie pokona, a „Kruchy lód” dodaje 3 obrażenia „Iskry” spowolnionemu stworzeniu. — D-495, D-496, D-497, D-581

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — 4. D-144: „Żar”, „Szron” and the second cast of the three spells; where 600 words do not hold it, an entry of its own with its own question — D-144
- Foundation entries, row 13 — 13. D-581: what the other five new branches give, and their prices — D-581
