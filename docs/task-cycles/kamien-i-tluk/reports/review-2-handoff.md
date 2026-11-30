# Handoff - reviewer of Slice 2 (stage `review-change`)

**Your stage.** A review of Slice 2 by an agent that did not make it: method `.the-way/task-cycle/review/SKILL.md` (`review-change`) - read it whole; you are read-only (no commit, no file of the product changed). **Range to review:** `64c0c8fa..650a7ecc` on the branch `task/kamien-i-tluk` (the slice's base to its head). **The executor's report:** `.runs/task-cycles/kamien-i-tluk/reports/executor-2-report.md` - read it. A slice marked as a trust boundary is reviewed for crafted input at that boundary (the answer “yes” of the two questions at start). The tests the slice's *Goal* says stay failing for a named later slice are no finding of this review. Your selection of the foundation and the guidelines is the slice's *Read* below, plus what you judge the diff reaches; the guideline files of the *Read* are read whole.

**Notes of the orchestrator for this review.** (1) The executor did not read `guidelines/styleguide-browser-view.md` whole (it searched it for icon and credit rules); read it whole yourself and judge whether anything of it bears on the five icon files and their credits. (2) The executor also added the five authors to the `AUTHORS` table of `tests/invariants/test_icon_credits.py` (a reach beyond the slice's goal that stays inside its *Change* file). (3) `python -B .the-way/elements/common/foundation_check.py` exits 1 with 6 errors on the slice's base too (six `decision:` lines of tests quoting D-145's former sentence; later slices own them) - no finding. (4) Check the origin of the five SVG files against the source at the commit `ICON_SOURCE_COMMIT` (network allowed for that read) and the untrusted-input rule of `icon-file-content`.


**Model class asked:** strongest (opus)

**Your directory for working copies:** `.runs/review-2/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/review-2-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 2 — Five icons from game-icons.net with their credits

- **Goal:** `assets/icons/rock.svg`, `rope-coil.svg`, `wood-club.svg`, `fox-head.svg` and `auto-repair.svg` are copied from github.com/game-icons/icons at the commit `ICON_SOURCE_COMMIT` of `src/browser/view/credits.ts` and changed as the files copied before were (no background, the shape in the one light colour the test of the icon files gives), each with its row in `ICON_CREDITS` (author as the source's licence file names the folder's contributor, page on game-icons.net); the tables of titles in `tests/invariants/test_icon_credits.py` and `tests/view/icons.test.mjs` hold each new title as the environment facts the foundation step wrote give it. Each file passes the untrusted-input rule of `icon-file-content`. No data names the icons yet, so the case of `tests/invariants/test_icon_credits.py` that the section credits each icon file stays failing for the five files until the data name them: Slices 3, 15 and 18 name them, and Slice 18 holds the test in its *Checks*. This needs network access to the source repository.
- **Change:** `assets/icons/rock.svg` · `assets/icons/rope-coil.svg` · `assets/icons/wood-club.svg` · `assets/icons/fox-head.svg` · `assets/icons/auto-repair.svg` · `src/browser/view/credits.ts` · `tests/invariants/test_icon_credits.py` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `foundations/decisions.md:4978-5031` D-27 · `foundations/invariants.md:319-341` icon-file-content, icon-credits ·
  Foundation entries: the five game-icons title facts, icon-credits ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:32-32` To do 4 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:36-36` To do 8 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:39-39` To do 11 ·
  `tests/view/icons.test.mjs:120-186` the changes and the titles
- **Model:** same — icons from outside with credit tables at a trust boundary (raised from `cheaper` by the orchestrator in the plan review)
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` · `npm run typecheck` · `npx eslint src/browser/view/credits.ts tests/view/icons.test.mjs` · `npx prettier --check src/browser/view/credits.ts tests/view/icons.test.mjs` · `npm test -- tests/quality/test_quality_invariants.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries: the five icon facts and `icon-credits`

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 32-32

4. Do gry wchodzą kamień, sznur i tłuk (pytania Q8 i Q9): sznur z 3 włókien w 10 minut gry i tłuk z 1 kamienia, 1 patyka i 1 sznura w 15 minut gry, przepisy czynności „Wytwórz” (D-443). Odkrycia (D-121): kamień — jak każdy zasób, gdy leży na odsłoniętym kafelku; sznur — pierwsze zebrane włókno; tłuk — pierwszy zebrany kamień. Ikony z game-icons.net z wpisem w „Autorzy grafiki” (D-27): kamień `rock`, sznur `rope-coil`, tłuk `wood-club`. Tłuk pasuje do ręki głównej; kamień i sznur nie pasują do żadnego miejsca wyposażenia (D-456).

### task-frozen.md lines 36-36

8. Tłuk naprawia się sznurem (pytania Q2, Q10 i Q13): gałąź „Naprawa” nowego drzewa otwiera czynność „Napraw — {rzecz}” z ikoną `auto-repair`, tak jak gałąź Ucisk otwiera „Ucisk”. Jej celami są przedmioty, którym dane gry dają znak naprawy sznurem — dziś sam tłuk; patyk znaku nie ma. Naprawa działa poza walką, naprawia przedmiot w ręce głównej, zużywa jeden sznur z plecaka, trwa 10 minut gry i cofa 10 ciosów zużycia; nie wykonuje się, dopóki tłuk nie stracił co najmniej 10 ciosów. Przy pustej ręce naprawa się nie wykonuje i nie bierze tłuka z plecaka, inaczej niż cios (D-457 zostaje bez zmiany). Powody, którymi reguła mówi, czemu naprawa się nie wykonuje (D-380; pytanie Q13): „w ręku: {rzecz}” przy innej broni w ręce głównej, np. „w ręku: patyk”; „w ręku: nic” przy pustej ręce; „za małe zużycie: {n} z 10 ciosów” przy przedmiocie, który stracił mniej niż 10 ciosów, {n} to ciosy stracone, np. „za małe zużycie: 3 z 10 ciosów”; brak sznura w plecaku — „brakuje 1 × sznur”; w minutach napaści — „trwa walka” (D-309). Kolejność: ręka, zużycie, brak sznura — powody o stanie rzeczy przed brakiem w plecaku (D-380). Cenę naprawy, jeden sznur, gracz czyta przy celu w wyborze celu, a komórka „Napraw” w wyborze czynności ceny nie ma, jak przy „Wytwórz”, „Opatrz” i „Ucisk” (D-363). Stoi w wyborze czynności w grupie „Wytwarzanie”, za „Wytwórz” (D-290; pytanie Q9, punkt 4); odkrywa się razem z drzewem, jak Ucisk (pytanie Q9, punkt 2).

### task-frozen.md lines 39-39

11. Do gry wchodzi lis: 36 zdrowia, cios 8, jedna reguła „Zawsze → cios”, jak niedźwiedź (pytanie Q8); ikona `fox-head` z wpisem w „Autorzy grafiki” (D-27); odkrywa go pierwsza napaść lisa (D-121). W scenie lis ma obrazki z paczki, jak wilk i niedźwiedź; gdy żadna z paczek, które nazywa D-271, nie ma lisa, cykl bierze go z innej paczki o wolnej licencji i rozszerza D-271; kamienia scena nie rysuje (D-316) (pytanie Q9, punkt 6).

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

- D-27: `foundations/decisions.md:4980-5034` (the plan gave 4978-5031)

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

**The gate.** Do not run the product's full gate (`npm test`): its run is mine or CI's. Run the focused checks of the slice that your review needs (read-only, no change of the product's files) (a single test file, the type check, the linter on the files you changed). Windows, Git Bash and PowerShell are both available; before you write any script read `a note of the author's vault`.

**Your report.** Write the full report to the path named below. The file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); its name begins with your role as required. Its last parts are **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing you looked for and did not find or found unclear, or `none`). Return to me: your status, your commits, a one-line check result naming what failed or did not run, the report's path, your questions and concerns, each reach beyond this handoff. Never start the next stage.
