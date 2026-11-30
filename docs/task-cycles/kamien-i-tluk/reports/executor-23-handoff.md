# Handoff - executor of Slice 23 (stage `make-change`)

**Your stage and variant.** The executor of a slice: under `.the-way/task-cycle/change/SKILL.md` (`make-change`), the variant row “a slice, or the retry of a slice”. Read that `SKILL.md` whole; a file it names (`task-cycle/change/slice.md` among them) when the step that names it comes. Your boundary: Slice 23 of the plan, nothing else; the slices before it are committed on the branch, the slices after it are not yours.

**Your slice's base:** `7545a468b6749934b930c5a8871b88747842120d` (the head of the branch when you were dispatched; your range starts there). Commit on the branch `task/kamien-i-tluk`, each commit by path (`git add <path>...`, never `git add -A`, `git add .` or `git commit -a`), English messages of the form the repository's log uses (`type: :emoji: what and why`, as `git log --oneline -10` shows). Never push.

**Model class asked:** same as the orchestrator (sonnet)

**Your directory for working copies:** `.runs/executor-23/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/executor-23-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 23 — The refill takes the item in its words, and the paragraph tells the break

- **Goal:** the words of the refill of an empty slot (`refill` of `GEAR_PLACES` in `src/browser/sim/data/gear.ts`) take the item the action takes, for the main hand and the pocket alike, so the paragraph of an encounter reads „Mag bierze tłuk z plecaka do ręki” and the chronicle's entry „Bierze tłuk z plecaka do ręki” (D-340 as rewritten); `combat-line.ts` gives them with the item's name from its data. The paragraph of an encounter tells the break right after the strike that caused it, since it gives each action and its outcome in order (D-147), in the form of D-340's entry. `tests/view/combat-line.test.mjs` and `tests/view/gear-words.test.mjs` hold both (cases first) and name the strike's new kind; they pass again.
- **Change:** `src/browser/sim/data/gear.ts` · `src/browser/view/combat-line.ts` · `tests/view/combat-line.test.mjs` · `tests/view/gear-words.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view · `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:11756-11801` D-340 · `foundations/decisions.md:7162-7194` D-147 · `foundations/decisions.md:12950-12961` D-457 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:34-34` To do 6 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:269-269` Settlements to record, row 16
- **Model:** same — the words of a turn in the order of its actions, a refill before the strike and the break after it.
- **Risk:** none
- **Checks:** `npm test -- tests/view/combat-line.test.mjs` · `npm test -- tests/view/gear-words.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed files
- **Depends on:** Slice 22 · Slice 13 · Foundation entries D-340

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 34-34

6. Broń zużywa się w walce (pytania S1, Q1, Q8, Q12): patyk i tłuk tracą jeden cios zużycia z każdym ciosem, który zadały; patyk pęka po 8 ciosach, tłuk po 20. Licznik ciosów trzyma postać, jeden dla każdego rodzaju broni, i trwa między przejściami, ręcznymi i w pętli; broń w ręce zużywa się dalej od miejsca, w którym skończyła poprzednia sztuka tego rodzaju; sztuka, która dojdzie do granicy, pęka i znika z ręki, a licznik tego rodzaju wraca do zera; zdjęcie broni na ekranie Postać ani zamiana regułą „Załóż” licznika nie zeruje. Śmierć, która zabiera wyposażenie, bo wskrzeszenie nie ma już użycia (D-190), zeruje liczniki postaci dla każdego rodzaju broni (pytanie Q12), także wtedy, gdy postać nie miała wprawy do stracenia, bo i wtedy wyposażenie przepada; dziś wyposażenie zabiera przy takiej śmierci `teamAtRunEnd` w `src/browser/sim/gear.ts` („Where the death that ended the map run takes the gear (`taken`), the gear of the map run is lost”), wołane z `teamAfterDeath` w `src/browser/sim/game.ts`, które postać po śmierci buduje jako `{ ...character, skills, generation }`, więc nowe pole licznika przeszłoby przez nią bez zerowania; „Restart” i „Zakończ” zostawiają liczniki, jak stały na końcu przejścia, tak jak wyposażenie (D-183). Pusta ręka bierze przy następnym ciosie sztukę z plecaka (D-457). Kronika (D-340; pytanie Q9, punkt 7): pęknięcie daje wpis „{Przedmiot} pękł” — „Patyk pękł”, „Tłuk pękł” — w minucie ciosu; uzupełnienie ręki tłukiem daje „Bierze tłuk z plecaka do ręki”, więc słowa uzupełnienia biorą przedmiot, a nie stoją przy miejscu jak dziś. „W minucie ciosu” to minuta, w której rozstrzygają się tury starcia (D-71); wpis pęknięcia stoi wtedy, jak wpis uzupełnienia, za akapitem starcia (D-340), a wpisy jednego starcia idą w kolejności tur: w jednej turze uzupełnienie ręki przed ciosem, a pęknięcie po nim; pęknięcie w jednej turze przed uzupełnieniem w następnej. Akapit starcia mówi o pęknięciu przy ciosie, który je spowodował, bo podaje „each action and its outcome in order” (D-147).

### task-frozen.md lines 269-269

| 16 | Pęknięcie broni daje wpis kroniki „{Przedmiot} pękł” w minucie ciosu, a uzupełnienie ręki brzmi „Bierze {przedmiot} z plecaka do ręki”. | sentence of D-340 | Pytanie Q9, punkt 7 (Not chosen tam) — ustawienie domyślne bez weta | czy pęknięcie daje wpis, i czy słowa uzupełnienia zostają przy miejscu z patykiem na sztywno |

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

- D-340: `foundations/decisions.md:11830-11890` (the plan gave 11756-11801)
- D-147: `foundations/decisions.md:7200-7233` (the plan gave 7162-7194)
- D-457: `foundations/decisions.md:13055-13067` (the plan gave 12950-12961)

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
