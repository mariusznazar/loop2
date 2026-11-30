# Handoff - executor of Slice 25 (stage `make-change`)

**Your stage and variant.** The executor of a slice: under `.the-way/task-cycle/change/SKILL.md` (`make-change`), the variant row “a slice, or the retry of a slice”. Read that `SKILL.md` whole; a file it names (`task-cycle/change/slice.md` among them) when the step that names it comes. Your boundary: Slice 25 of the plan, nothing else; the slices before it are committed on the branch, the slices after it are not yours.

**Your slice's base:** `8cb681ba4ecb1718e2ee4c5b72fcd6665f22301f` (the head of the branch when you were dispatched; your range starts there). Commit on the branch `task/kamien-i-tluk`, each commit by path (`git add <path>...`, never `git add -A`, `git add .` or `git commit -a`), English messages of the form the repository's log uses (`type: :emoji: what and why`, as `git log --oneline -10` shows). Never push.

**Model class asked:** same as the orchestrator (sonnet)

**Your directory for working copies:** `.runs/executor-25/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/executor-25-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 25 — The blows left of the weapon in the main hand, on the screen Postać and the screen of a map run

- **Goal:** the player reads how many blows the weapon in the main hand has left out of its limit, in the form of the task's example „Tłuk — 14 z 20 ciosów”, the numbers from the simulation (the limit and the counts that `src/browser/sim/wear.ts` of Slices 12–15 gives): on the screen of a map run in the line of the gear, right after the piece of the main hand (`gear-lines.ts`); on the screen Postać in the gear section, in a line right under the tiles, in the header of the pick of the main hand and in the name a screen reader reads for the tile of the main hand, while the tile itself still shows its icon alone (`character-gear.tsx`; see *Choices*). The rules of the screen Postać and of the body row in the style guide say where the count stands and in which role; no new role, value of a token or meaning of a role comes in. Cases first in the two tests. The slice checks both layouts in a real browser by `.claude/skills/loop2-play/SKILL.md`, and its screenshots go where that skill says for the request.
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/character-gear.tsx` · `tests/view/gear-lines.test.mjs` · `tests/view/character-gear.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` ·
  `foundations/part_map.md:3-32` browser-view ·
  Foundation entries: row 9 ·
  `foundations/decisions.md:13006-13017` D-461 ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:35-35` To do 7 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:96-100` Q5 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:186-186` Questions carried to cycle · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:262-262` Settlements to record, row 9 ·
  `tests/view/character-gear.test.mjs:1-120` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — a place on two screens that changes two rules of the style guide.
- **Risk:** none
- **Checks:** `npm test -- tests/view/gear-lines.test.mjs` · `npm test -- tests/view/character-gear.test.mjs` · `npm test -- tests/view/world-area.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed `.ts`, `.tsx` and `.mjs` files · the check of both layouts by `.claude/skills/loop2-play/SKILL.md`, section „Check the phone layout”
- **Depends on:** Slice 24 · Slice 14 · Foundation entries row 9

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 35-35

7. Gracz widzi zużycie przy broni w ręce głównej (pytanie Q5): kafelek ręki na ekranie Postać i wiersz wyposażenia („w ręku”) na ekranie przejścia mówią, ile ciosów broni zostało, np. „Tłuk — 14 z 20 ciosów”; jednostką zużycia i naprawy są ciosy (pytanie Q10).

### task-frozen.md lines 96-100

- Q5. Gdzie gracz widzi zużycie broni?
  - Answer: Przy broni w ręce głównej: kafelek ręki na ekranie Postać i wiersz wyposażenia („w ręku”) na ekranie przejścia mówią, ile ciosów broni zostało, np. „Tłuk — 14 z 20 ciosów” (dokładne brzmienie i miejsce — cykl, według styleguide'u); pęknięcie daje wpis kroniki (pytanie Q9, punkt 7). Słaby punkt podany przy drodze: więcej pracy w widoku; po zadaniu 10 liczba należy do sztuki, ale miejsce, w którym stoi, zostaje.
  - Not chosen:
    - b) tylko wpis kroniki przy pęknięciu, jak w starej grze — koszt najmniejszy; gracz nie wie, kiedy naprawić, więc wybór „naprawić czy zrobić nowy” robi na ślepo.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, pozycja 8 = pytanie Q5 rozmowy `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2 (tura 17): „8 a”.

### task-frozen.md lines 186-186

- Dokładne brzmienie i miejsce liczby ciosów na kafelku ręki na ekranie Postać i w wierszu wyposażenia na ekranie przejścia — cykl, według styleguide'u (pytanie Q5: „dokładne brzmienie i miejsce — cykl, według styleguide'u”).

### task-frozen.md lines 262-262

| 9 | Kafelek ręki na ekranie Postać i wiersz wyposażenia na ekranie przejścia mówią, ile ciosów zostało broni w ręce głównej, np. „Tłuk — 14 z 20 ciosów”. | decision | Pytanie Q5 (Not chosen: b) — wybór Mariusza | czy zużycie widać tylko po wpisie kroniki przy pęknięciu |

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

- D-461: `foundations/decisions.md:13111-13123` (the plan gave 13006-13017)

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
