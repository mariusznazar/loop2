# Handoff - executor of Slice 4 (stage `make-change`)

**Your stage and variant.** The executor of a slice: under `.the-way/task-cycle/change/SKILL.md` (`make-change`), the variant row “a slice, or the retry of a slice”. Read that `SKILL.md` whole; a file it names (`task-cycle/change/slice.md` among them) when the step that names it comes. Your boundary: Slice 4 of the plan, nothing else; the slices before it are committed on the branch, the slices after it are not yours.

**Your slice's base:** `0a0a1ce7e29ebdd864c5265e8941b5714fd4f3d3` (the head of the branch when you were dispatched; your range starts there). Commit on the branch `task/kamien-i-tluk`, each commit by path (`git add <path>...`, never `git add -A`, `git add .` or `git commit -a`), English messages of the form the repository's log uses (`type: :emoji: what and why`, as `git log --oneline -10` shows). Never push.

**Model class asked:** same as the orchestrator (sonnet)

**Your directory for working copies:** `.runs/executor-4/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/executor-4-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 4 — „Uderz — {rzecz}”: the strike as a verb with the weapons as targets

- **Goal:** the action kind `strikeWithStick` is rewritten as `strike`, labelled „Uderz”, a verb whose targets are the items whose data row carries a new target property, the weapon (`TargetProperty` gains it), with its damage: the stick 6, the club 12. The strike takes the named weapon from the main hand; an empty hand takes a piece of the named weapon from the backpack in the same turn (D-457); with another weapon in the main hand it is not carried out and its reason is „w ręku: {rzecz}”; with the named weapon neither in the hand nor in the backpack, „brakuje 1 × {rzecz}” (D-380). Its damage is the target's damage with the bought ranks of „Mocniejszy cios”, which now raise every weapon; „Walka bronią jednoręczną” grows by the strike with every target; the program check accepts the strike only with a weapon of the data as its target; `actionPrice` gives the strike no price. In `src/browser/sim/saved-game.ts` only the key of the closed list of combat verbs changes (the version stays: Slice 16). The constant `strike` of `tests/sim/reference-programs.mjs` names the stick as its target, so every reference program fights as before. The failing cases come first in `tests/sim/combat.test.mjs`: the club's 12 and the stick's 6, each with „Mocniejszy cios”; the refused strike with another weapon in the hand and its reason; the refill of the named weapon into an empty hand. Left failing, each until the slice named: `tests/sim/previous-programs.test.mjs`, `tests/invariants/test_program_closed_lists.py`, `tests/sim/actions.test.mjs` — Slice 5; `tests/sim/data.test.mjs`, `tests/sim/encounters.test.mjs`, `tests/sim/gear-combat.test.mjs`, `tests/sim/skills.test.mjs`, `tests/sim/rule-signs.test.mjs` — Slice 6; `tests/sim/pressure.test.mjs`, `tests/sim/run-record.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/sim/gear-condition.test.mjs`, `tests/sim/campfire.test.mjs` — Slice 7; `tests/view/program-editor.test.mjs`, `tests/view/body-blow.test.mjs`, `tests/view/gear-editor.test.mjs` — Slice 8; `tests/view/rule-editor.test.mjs`, `tests/view/tabs-area.test.mjs` — Slice 9; `tests/view/scene-picture.test.mjs` — Slice 10; `tests/sim/gear-combat-wear.test.mjs` — Slice 13; `tests/view/combat-line.test.mjs`, `tests/view/gear-words.test.mjs` — Slice 23; `tests/view/chronicle.test.mjs` — Slice 24; `tests/sim/saved-game.test.mjs` — Slice 16 (already failing); `tests/view/icons.test.mjs` — Slice 19 (already failing). Added in the plan review: the `decision:` line at `tests/sim/combat.test.mjs:46` quotes D-145's former sentence („A stick stays in the main hand after a strike, with its condition unchanged.”), which the foundation step rewrote (foundation step report: `foundation_check.py` lists it); this slice's change of that file drops that line or fits it to D-145 as written now, the strike already being cited by D-144 there.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/program.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/combat.test.mjs` · `tests/sim/reference-programs.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7087-7121` D-144 · `foundations/decisions.md:7213-7228` D-150 · `foundations/decisions.md:7648-7678` D-379 · `foundations/decisions.md:8465-8482` D-380 · `foundations/decisions.md:8484-8503` D-443 · `foundations/decisions.md:12935-12948` D-456 · `foundations/decisions.md:12950-12961` D-457 · `foundations/decisions.md:10110-10137` D-290 ·
  `foundations/invariants.md:364-373` program-closed-lists ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:33-33` To do 5 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:90-95` Q4 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:259-261` Settlements to record, rows 6–8 ·
  `src/browser/sim/action-targets.ts` · `src/browser/sim/saved-game.ts:328-346` the closed list of combat verbs
- **Model:** same — a rule of the simulation that reaches its data, its program check, combat and the saved game's closed list.
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/combat.test.mjs` (its new cases written first) · `npm test -- tests/balance/agreement.test.mjs` · `npm run typecheck` · `node tests/quality/eslint-size-rules.mjs` · `npx eslint` and `npx prettier --check` on the changed files
- **Depends on:** Slice 1 · Slice 3 · Foundation entries D-144, D-150, D-379, D-380, D-290, D-456

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 33-33

5. Cios staje się czynnością walki z celem „Uderz — {rzecz}”, której celami są przedmioty opisane w danych gry jako broń — dziś patyk i tłuk; dawne „Uderz — patyk” staje się „Uderz — Patyk” tej samej czynności (pytanie Q4). Cios bierze broń z ręki głównej, a pusta ręka bierze z plecaka sztukę przedmiotu, który reguła nazywa (D-457). Gdy w ręce jest inna broń, cios się nie wykonuje, a reguła podaje powód, np. „w ręku: patyk”; zamianę robi reguła „Załóż — Tłuk”. Obrażenia: patyk 6 (D-144, bez zmiany), tłuk 12 (pytanie Q8); oba ciosy rozwijają „Walka bronią jednoręczną”, a „Mocniejszy cios” dodaje 2 obrażenia każdej broni. Przepisanie dawnej czynności obejmuje dane, kod, testy i programy wzorcowe.

### task-frozen.md lines 90-95

- Q4. Jak postać bije tłukiem i co robi cios, gdy w ręce głównej jest inna broń? (Pytanie kanoniczne rundy; czytają je zadania 10 i 11.)
  - Answer: Czynność walki „Uderz” dostaje cel: „Uderz — {rzecz}”, której celami są przedmioty opisane w danych gry jako broń — dziś patyk i tłuk; dawne „Uderz — patyk” staje się „Uderz — Patyk” tej samej czynności. Cios bierze broń z ręki głównej; pusta ręka bierze z plecaka sztukę przedmiotu, który reguła nazywa (D-457). Gdy w ręce jest inna broń, cios się nie wykonuje, a reguła podaje powód, np. „w ręku: patyk”; zamianę robi reguła „Załóż — Tłuk” (np. „Zawsze → Załóż — Tłuk” nad ciosem — gdy tłuk już jest w ręce, „Załóż” ma powód „już założone: tłuk” i program idzie dalej). Oba ciosy rozwijają „Walka bronią jednoręczną”, a „Mocniejszy cios” dodaje 2 obrażenia każdej broni. Koszt podany przy drodze: przepisanie dawnej czynności w danych, kodzie, testach i programach wzorcowych oraz w D-144, D-150, D-290, D-363, D-379 i D-380; każda następna broń z katalogu przedmiotów (zadanie 11) to wiersz danych. Słaby punkt podany przy drodze: gracz musi sam napisać regułę zamiany patyka na tłuk, a zmiana dotyka każdej decyzji, która dziś nazywa „Uderz — patyk”. Część z dokumentów: D-443: „An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data. An action made before this rule keeps a kind of its own until a change rewrites it.”
  - Not chosen:
    - b) jak a, ale cios z inną bronią w ręce sam ją zamienia: odkłada ją do plecaka i bierze nazwaną z plecaka w tej samej turze — rozszerza D-457, które dziś uzupełnia tylko puste miejsce, a jedna reguła zaczyna robić dwie rzeczy w jednej turze.
    - c) osobna czynność „Uderz — tłuk” obok „Uderz — patyk”, jak dziś — mniej zmian teraz, ale wbrew D-443, a każda broń z katalogu przedmiotów to kolejny rodzaj czynności w kilku plikach kodu i testów.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, pozycja 4 = pytanie Q4 rozmowy `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2 (tura 17): „4 a”; `foundations/decisions.md`, D-443 i D-457, pierwsze akapity, 71cb1f1c.

### task-frozen.md lines 259-261

| 6 | Cios to czynność „Uderz — {rzecz}”, której celami są przedmioty opisane w danych gry jako broń — dziś patyk i tłuk; bierze nazwaną broń z ręki głównej, do pustej ręki z plecaka, a przy innej broni w ręce się nie wykonuje, z powodem „w ręku: {rzecz}”, i zamianę robi reguła „Załóż”. | sentence of D-144 | Pytanie Q4 (Not chosen: b, c) — wybór Mariusza | czy dodać osobną czynność „Uderz — tłuk”, czy cios sam zamienia broń w ręce |
| 7 | „Uderz — {rzecz}” z każdym celem rozwija „Walka bronią jednoręczną”. | sentence of D-150 | Pytanie Q4 (Not chosen: b, c) — wybór Mariusza | czy cios tłukiem rozwija nowe drzewo prostych narzędzi albo żadne |
| 8 | „Mocniejszy cios” dodaje 2 obrażenia ciosu każdą bronią, nie tylko patykiem. | sentence of D-379 | Pytanie Q4 (Not chosen: b, c) — wybór Mariusza | czy gałąź zostaje przy patyku, a tłuk bije bez niej |

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

- D-144: `foundations/decisions.md:7107-7148` (the plan gave 7087-7121)
- D-150: `foundations/decisions.md:7251-7270` (the plan gave 7213-7228)
- D-379: `foundations/decisions.md:7689-7728` (the plan gave 7648-7678)
- D-380: `foundations/decisions.md:8526-8546` (the plan gave 8465-8482)
- D-443: `foundations/decisions.md:8547-8568` (the plan gave 8484-8503)
- D-456: `foundations/decisions.md:13038-13054` (the plan gave 12935-12948)
- D-457: `foundations/decisions.md:13055-13067` (the plan gave 12950-12961)
- D-290: `foundations/decisions.md:10174-10207` (the plan gave 10110-10137)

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
