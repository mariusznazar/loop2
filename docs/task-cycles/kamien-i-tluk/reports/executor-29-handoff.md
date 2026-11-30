# Handoff - executor of Slice 29 (stage `make-change`)

**Your stage and variant.** The executor of a slice: under `.the-way/task-cycle/change/SKILL.md` (`make-change`), the variant row “a slice, or the retry of a slice”. Read that `SKILL.md` whole; a file it names (`task-cycle/change/slice.md` among them) when the step that names it comes. Your boundary: Slice 29 of the plan, nothing else; the slices before it are committed on the branch, the slices after it are not yours.

**Your slice's base:** `77ab16e1c1e6d33cf3867e3124e597c167c79241` (the head of the branch when you were dispatched; your range starts there). Commit on the branch `task/kamien-i-tluk`, each commit by path (`git add <path>...`, never `git add -A`, `git add .` or `git commit -a`), English messages of the form the repository's log uses (`type: :emoji: what and why`, as `git log --oneline -10` shows). Never push.

**Model class asked:** same as the orchestrator (sonnet)

**Your directory for working copies:** `.runs/executor-29/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/executor-29-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 29 — The view's tests that the new maps and the earlier slices made fail

- **Goal:** (Added in the plan review, after Slice 20's report.) The tests of the view (`tests/view/`) that fail after Slices 11–20 and that no slice of the plan owns pass again, each by the change its cause needs, with what each test checks kept: `tests/view/end-window-lines.test.mjs` and `tests/view/end-window.test.mjs` (after Las — głębiej the button „Otwarte: Zbocze →” now appears), `tests/view/maps-screen.test.mjs` (the Las counter reads „0 z 9”, the test expects „0 z 8”), `tests/view/program-editor.test.mjs` (the case „the resource lists offer the resources of every map”, whose list now ends with the stone, and two other cases that the report of Slice 20 says fail), `tests/view/rule-editor.test.mjs`. The executor first measures which tests of `tests/view/` fail on this slice's base (the Node tests of that directory only, after one build; no Python test and no full gate) and writes the list with each cause into the report; a failing test whose owner is another slice of the plan (the Goals of Slices 21, 22, 23 and 24: `map-lines`, `catalog-lines`, `map-catalog`, `combat-line`, `gear-words`, `chronicle`) is left to it and named. A test that fails because of a defect of the product's code and not of the test goes into the report with the cause and is not made to pass by a change of the test. Expected values come from the game's data or the decisions and not from what the code gives today.
- **Change:** `tests/view/end-window-lines.test.mjs` · `tests/view/end-window.test.mjs` · `tests/view/maps-screen.test.mjs` · `tests/view/program-editor.test.mjs` · `tests/view/rule-editor.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:30-30` To do 2 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:38-38` To do 10
- **Model:** same — tests whose cause the executor must find (the changes of eight slices and two maps) and whose expected values must come from the game's data.
- **Risk:** none
- **Checks:** `npm test -- tests/view/end-window-lines.test.mjs` · `npm test -- tests/view/end-window.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npx eslint` and `npx prettier --check` on the changed files
- **Depends on:** Slice 20

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 30-30

2. Do gry wchodzi Zbocze, mapa z nową regułą w warunku rozwiązania, a nie ściana (tabela szkieletu, wiersz 6; pytanie S2): otwiera je rozwiązany Las — głębiej; siatka 5 × 5, wejście losowe, 7 °C, krok 8 minut („drożej niż zwykle” na karcie, D-327); rozwiązuje je passa 480 minut razem z 10 kamieniami w plecaku w chwili domknięcia; kamień leży tylko na Zboczu — gęstość 0,3, 15 na kafelku, nie odnawia się; patyki 0,5 · 8 · 40 minut, jagody 0,4 · 6 · 50 minut, bez mchu i włókna; wilk z szansą 0,004 na minutę po 240 minutach spokoju; region „Zbocze”, nowa grupa w katalogu map (D-325) (pytanie Q8). W kolejności danych map Zbocze stoi zaraz za Lasem — głębiej IV (pytanie S3).

### task-frozen.md lines 38-38

10. Do gry wchodzi Las — jar, ściana, która pyta o broń mocniejszą niż patyk (tabela szkieletu, wiersz 7; pytanie S2): otwiera go rozwiązana wataha; region Las; siatka 5 × 5, wejście losowe, 7 °C, krok 5 minut; zasoby Lasu (patyki 0,7 · 12 · 30, jagody 0,5 · 8 · 40, mech 0,4 · 6 · 60, włókno 0,4 · 6 · 60); rozwiązuje go passa 540 minut razem z pięcioma pokonanymi napaściami lisa; lis napada z szansą 0,015 na minutę po 90 minutach spokoju (pytanie Q8). Jar nie odmawia ani wejścia, ani rozwiązania z braku tłuka (D-448: „A wall never refuses to be entered or solved for the lack of the thing it asks for.”). Zdanie warunku: „540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz pięć pokonanych napaści lisa”; zdanie celu: „Dziewięć godzin bez zmiany programu i pięć pokonanych lisów.”; tekst rozwiązania „Las — jar rozwiązany” (pytanie Q9, punkt 1). W kolejności danych map jar stoi zaraz za Lasem — matecznikiem (pytanie S3).

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

none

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
