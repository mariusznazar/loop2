# Handoff - executor of Slice 26 (stage `make-change`)

**Your stage and variant.** The executor of a slice: under `.the-way/task-cycle/change/SKILL.md` (`make-change`), the variant row “a slice, or the retry of a slice”. Read that `SKILL.md` whole; a file it names (`task-cycle/change/slice.md` among them) when the step that names it comes. Your boundary: Slice 26 of the plan, nothing else; the slices before it are committed on the branch, the slices after it are not yours.

**Your slice's base:** `8c14b56f609d4a69e660cd00d2c6104624cc5f0c` (the head of the branch when you were dispatched; your range starts there). Commit on the branch `task/kamien-i-tluk`, each commit by path (`git add <path>...`, never `git add -A`, `git add .` or `git commit -a`), English messages of the form the repository's log uses (`type: :emoji: what and why`, as `git log --oneline -10` shows). Never push.

**Model class asked:** same as the orchestrator (sonnet) - raised from cheaper because the slice also holds a test of the card of Zbocze

**Your directory for working copies:** `.runs/executor-26/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/executor-26-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 26 — The editor's pick offers „Uderz” and „Napraw” with their targets

- **Goal:** a new test of the view holds what the pick of the rule panel shows of the two verbs: „Napraw” in „Wytwarzanie” right after „Wytwórz” with no price at its cell, its target „Tłuk” with the price „1 × sznur”; „Uderz” in „Żywność i walka” with its targets „Patyk” and „Tłuk” and no price (D-290, D-363). Where the view does not show it so, the slice reports it rather than changing a module (none is in its *Change*). Added in the plan review (Slice 21's report, concern 1): a case of `tests/view/maps-screen.test.mjs` holds that the card of Zbocze draws the row „10 × kamień w plecaku” with its icon and the sentence under it (`src/browser/view/map-card.tsx`, `holdRow` of `map-lines.ts`), and that the card of Las — głębiej draws neither; written first and seen failing by a mutation that drops the row from the card (restored after). The new test takes the item's words from the game's data.
- **Change:** `tests/view/repair-pick.test.mjs` · `tests/view/maps-screen.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:10110-10137` D-290 · `foundations/decisions.md:10451-10466` D-363 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:36-36` To do 8 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:267-267` Settlements to record, row 14 ·
  `src/browser/view/item-target-pick.ts` · `tests/view/pressure-pick.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/repair-pick.test.mjs` · `npx eslint tests/view/repair-pick.test.mjs` · `npx prettier --check tests/view/repair-pick.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/maps-screen.test.mjs`
- **Depends on:** Slice 25 · Foundation entries D-290, D-363

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 36-36

8. Tłuk naprawia się sznurem (pytania Q2, Q10 i Q13): gałąź „Naprawa” nowego drzewa otwiera czynność „Napraw — {rzecz}” z ikoną `auto-repair`, tak jak gałąź Ucisk otwiera „Ucisk”. Jej celami są przedmioty, którym dane gry dają znak naprawy sznurem — dziś sam tłuk; patyk znaku nie ma. Naprawa działa poza walką, naprawia przedmiot w ręce głównej, zużywa jeden sznur z plecaka, trwa 10 minut gry i cofa 10 ciosów zużycia; nie wykonuje się, dopóki tłuk nie stracił co najmniej 10 ciosów. Przy pustej ręce naprawa się nie wykonuje i nie bierze tłuka z plecaka, inaczej niż cios (D-457 zostaje bez zmiany). Powody, którymi reguła mówi, czemu naprawa się nie wykonuje (D-380; pytanie Q13): „w ręku: {rzecz}” przy innej broni w ręce głównej, np. „w ręku: patyk”; „w ręku: nic” przy pustej ręce; „za małe zużycie: {n} z 10 ciosów” przy przedmiocie, który stracił mniej niż 10 ciosów, {n} to ciosy stracone, np. „za małe zużycie: 3 z 10 ciosów”; brak sznura w plecaku — „brakuje 1 × sznur”; w minutach napaści — „trwa walka” (D-309). Kolejność: ręka, zużycie, brak sznura — powody o stanie rzeczy przed brakiem w plecaku (D-380). Cenę naprawy, jeden sznur, gracz czyta przy celu w wyborze celu, a komórka „Napraw” w wyborze czynności ceny nie ma, jak przy „Wytwórz”, „Opatrz” i „Ucisk” (D-363). Stoi w wyborze czynności w grupie „Wytwarzanie”, za „Wytwórz” (D-290; pytanie Q9, punkt 4); odkrywa się razem z drzewem, jak Ucisk (pytanie Q9, punkt 2).

### task-frozen.md lines 267-267

| 14 | „Napraw” stoi w wyborze czynności w grupie „Wytwarzanie”, za „Wytwórz”, a „Uderz” zastępuje „Uderz — patyk” w „Żywność i walka”. | sentence of D-290 | Pytanie Q9, punkt 4 (Not chosen tam) — ustawienie domyślne bez weta; pytanie Q4 — wybór Mariusza | czy naprawa stoi przy ciosie w „Żywność i walka” |

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

- D-290: `foundations/decisions.md:10174-10207` (the plan gave 10110-10137)
- D-363: `foundations/decisions.md:10520-10536` (the plan gave 10451-10466)

Also read, whole, each file and entry the *Read* names that is not a decision of the list above (guidelines, invariants by the lines the plan gives, the part map, the glossary, the code files). Where the work reaches something the *Read* does not name, read it and name the reach in the report.

## Common part of every handoff of this cycle

**Delegation.** The person who requested this cycle has delegated intermediate choices to the orchestrator (me). Nothing I answer is that person's approval. The human's only contact in this cycle is the pull request, so you ask the human nothing; a question goes to me in your report with status `questions`.

**Worktree.** Work from the root of the task's worktree, `the task's worktree`, branch `task/kamien-i-tluk`, base `71cb1f1c` on `main`. The pinned the-way is its `.the-way` (commit `6ed3cb364adedacea214d2a0df690cea32f2e72f`; verified). Read your stage's method by its path under `.the-way/task-cycle/`, whole; read a file it names, one beside it included, only when the step or variant that names it comes. Run the-way's scripts from the worktree's root as `.the-way/<path>`. Dependencies are installed (`npm ci` done). Read the product's `AGENTS.md` (it names the guidelines and skills for each kind of work).

**The task.** The frozen task is `.runs/task-cycles/kamien-i-tluk/task-frozen.md` (a copy of the task document, Polish; its `Status: ready for cycle`, approved 2026-11-29). Its sections *To do*, *Questions to settle* (S1–S4, Q1–Q13, the joint question), *Decisions in play*, *Settlements to record* and *Out of scope* bind. Reports, code comments and commit messages are in English; strings the game shows stay in Polish as the task gives them.

**The two answers at start.** (1) Trust boundary: yes — `assets/icons/**` and `assets/sprites/**` (the change adds game-icons.net icons and the pictures of the fox from a pack of free licence) and `src/browser/sim/previous-programs.ts`, `src/browser/sim/saved-game.ts` (programs and saved game from the server). Crafted input at these boundaries is to be considered. (2) Irreversible operation: no.

**Route.** Planned slices (orchestrator's judgment). No spec exists: the task leaves no open design choice. A decision-sized choice that you meet and that the task, the foundation and its sources do not settle is returned as `returned` with no code (see your method), never made silently.

**The foundation you read.** What the slice's *Read* names (above); the index of decisions `.runs/orchestrator/decision-index.md` may be used to find a decision a wider reach needs.

**Working copies.** An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Before you return, remove each working copy by its full path (a worktree with `git worktree remove --force`, then `git worktree prune`), keep in `reports/` what the report needs, and state in the report where each copy stood and that it was removed.

**Files of the cycle.** `cycle.md` and the other files of `.runs/task-cycles/kamien-i-tluk/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

**The gate.** Do not run the product's full gate (`npm test`): its run is mine or CI's. Run only the focused checks your method asks for (a single test file, the type check, the linter on the files you changed). Windows, Git Bash and PowerShell are both available; before you write any script read `a note of the author's vault`.

**Your report.** Write the full report to the path named below. The file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); its name begins with your role as required. Its last parts are **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing you looked for and did not find or found unclear, or `none`). Return to me: your status, your commits, a one-line check result naming what failed or did not run, the report's path, your questions and concerns, each reach beyond this handoff. Never start the next stage.
