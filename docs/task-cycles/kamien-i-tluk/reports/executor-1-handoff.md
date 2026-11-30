# Handoff — executor of Slice 1 (stage `make-change`)

**Your stage and variant.** The executor of a slice: under `.the-way/task-cycle/change/SKILL.md` (`make-change`), the variant row “a slice, or the retry of a slice”. Read that `SKILL.md` whole; a file it names (`task-cycle/change/slice.md` among them) when the step that names it comes. Your boundary: Slice 1 of the plan, nothing else; the slices before it are committed on the branch, the slices after it are not yours.

**Your slice's base:** `dea58c3dcf7d7f00e76b0737906f963845863b55` (the head of the branch when you were dispatched; your range starts there). Commit on the branch `task/kamien-i-tluk`, each commit by path (`git add <path>…`, never `git add -A`, `git add .` or `git commit -a`), English messages of the form the repository's log uses (`type: :emoji: what and why`, as `git log --oneline -10` shows). Never push.

**Model class asked for this slice:** cheaper than the orchestrator (haiku)

**Your directory for working copies:** `.runs/executor-1/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/executor-1-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The plan's remark on the order of the slices, the tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in your slice's *Goal*; the handoff lists no failing test of its own — you measure each test that fails for your slice on your slice's base, as `slice.md` gives.

## Your slice, word for word from `plan.md`

### Slice 1 — The scene stops naming the strike's kind

- **Goal:** `src/browser/view/scene-picture.ts` no longer names the action kind `strikeWithStick`: in its switch over the kind of the current action, the case that names it, and any other case whose result is the very result of the `default` branch, goes, so the strike falls to `default` with the same result as now. Behaviour does not change. Purpose: Slice 4 renames the strike's kind in the simulation, and the build type-checks the browser's files before any test runs, so a later rename must change no file of `browser-view`.
- **Change:** `src/browser/view/scene-picture.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33-33` To do 5
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-picture.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view/scene-picture.ts` · `npx prettier --check src/browser/view/scene-picture.ts`
- **Depends on:** none

## Passages of the task your *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 33–33

5. Cios staje się czynnością walki z celem „Uderz — {rzecz}”, której celami są przedmioty opisane w danych gry jako broń — dziś patyk i tłuk; dawne „Uderz — patyk” staje się „Uderz — Patyk” tej samej czynności (pytanie Q4). Cios bierze broń z ręki głównej, a pusta ręka bierze z plecaka sztukę przedmiotu, który reguła nazywa (D-457). Gdy w ręce jest inna broń, cios się nie wykonuje, a reguła podaje powód, np. „w ręku: patyk”; zamianę robi reguła „Załóż — Tłuk”. Obrażenia: patyk 6 (D-144, bez zmiany), tłuk 12 (pytanie Q8); oba ciosy rozwijają „Walka bronią jednoręczną”, a „Mocniejszy cios” dodaje 2 obrażenia każdej broni. Przepisanie dawnej czynności obejmuje dane, kod, testy i programy wzorcowe.

## The decisions your *Read* names, with their ranges in `foundations/decisions.md` now

none

Also read, whole, each file and entry your *Read* names that is not a decision of the list above (guidelines, invariants by the lines the plan gives, the part map, the glossary, the code files). Where your work reaches something your *Read* does not name, read it and name the reach in your report.

## Common part of every handoff of this cycle

**Delegation.** The person who requested this cycle has delegated intermediate choices to the orchestrator (me). Nothing I answer is that person's approval. The human's only contact in this cycle is the pull request, so you ask the human nothing; a question goes to me in your report with status `questions`.

**Worktree.** Work from the root of the task's worktree, `the task's worktree`, branch `task/kamien-i-tluk`, base `71cb1f1c` on `main`. The pinned the-way is its `.the-way` (commit `6ed3cb364adedacea214d2a0df690cea32f2e72f`; verified). Read your stage's method by its path under `.the-way/task-cycle/`, whole; read a file it names, one beside it included, only when the step or variant that names it comes. Run the-way's scripts from the worktree's root as `.the-way/<path>`. Dependencies are installed (`npm ci` done). Read the product's `AGENTS.md` (it names the guidelines and skills for each kind of work).

**The task.** The frozen task is `.runs/task-cycles/kamien-i-tluk/task-frozen.md` (a copy of the task document, Polish; its `Status: ready for cycle`, approved 2026-11-29). Its sections *To do*, *Questions to settle* (S1–S4, Q1–Q13, the joint question), *Decisions in play*, *Settlements to record* and *Out of scope* bind. Reports, code comments and commit messages are in English; strings the game shows stay in Polish as the task gives them.

**The two answers at start.** (1) Trust boundary: yes — `assets/icons/**` and `assets/sprites/**` (the change adds game-icons.net icons and the pictures of the fox from a pack of free licence) and `src/browser/sim/previous-programs.ts`, `src/browser/sim/saved-game.ts` (programs and saved game from the server). Crafted input at these boundaries is to be considered. (2) Irreversible operation: no.

**Route.** Planned slices (orchestrator's judgment). No spec exists: the task leaves no open design choice. A decision-sized choice that you meet and that the task, the foundation and its sources do not settle is returned as `returned` with no code (see your method), never made silently.

**The foundation you read.** What your slice's *Read* names (above); the index of decisions `.runs/orchestrator/decision-index.md` may be used to find a decision a wider reach needs.

**Working copies.** An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Before you return, remove each working copy by its full path (a worktree with `git worktree remove --force`, then `git worktree prune`), keep in `reports/` what the report needs, and state in the report where each copy stood and that it was removed.

**Files of the cycle.** `cycle.md` and the other files of `.runs/task-cycles/kamien-i-tluk/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

**The gate.** Do not run the product's full gate (`npm test`): its run is mine or CI's. Run only the focused checks your method asks for (a single test file, the type check, the linter on the files you changed). Windows, Git Bash and PowerShell are both available; before you write any script read `a note of the author's vault`.

**Your report.** Write the full report to the path named below. The file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); its name begins with your role as required. Its last parts are **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing you looked for and did not find or found unclear, or `none`). Return to me: your status, your commits, a one-line check result naming what failed or did not run, the report's path, your questions and concerns, each reach beyond this handoff. Never start the next stage.
