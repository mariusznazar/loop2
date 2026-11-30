# Handoff — the executor of slice 9 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 9** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `e5693ae0b324924c4a8ce99947238483e6bacdf0`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-9-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-9/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 9 — Wyczuj and Odnów

- **Goal:** The two other ordinary spells take effect, their code in `src/browser/sim/spells.ts`. „Wyczuj — {rzecz}” reveals, when it lands, the nearest unrevealed tile within its radius (2 steps of `hexDistance`, +1 a rank of „Dalsze wyczucie”, the character's tile included) on which the thing lies, ties going to the earlier tile in the list of the map's tiles as `nearestTile` does, and with „Szersze wyczucie” as many of the nearest such tiles as its ranks give (1 + a rank), fewer where fewer lie within the radius (*To do* 6, row 11); the tiles it reveals give the events and the discoveries of exploring — the items lying on them enter the Understanding (D-121) — in `src/browser/sim/understanding.ts`; one that finds no such tile still takes its energy and gives no practice, while one that reveals gives one (D-193). „Odnów — {rzecz}” takes back, outside combat, 4 blows of wear and 2 more a rank of „Głębsza odnowa” from the piece the main hand holds of an item marked for repair, never below no wear (*To do* 7, row 13, D-451 changed), with the helper of the wear of a piece in `src/browser/sim/wear.ts`, the piece's other numbers and every other club as they were. `src/browser/sim/run.ts` lands both and pays their energy as D-177 changed gives, a „Wyczuj” that found nothing included; neither is an exploring, so the invariant `exploring-reveal` stays as it is. `run.ts` gains only the calls.
- **Change:** `src/browser/sim/spells.ts` · `src/browser/sim/run.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/wear.ts` · `tests/sim/sense-renew.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:33-34` To do · `.runs/task-cycles/czary-maga/task.md:45-45` To do · `.runs/task-cycles/czary-maga/task.md:128-132` Questions to settle · `.runs/task-cycles/czary-maga/task.md:242-244` Settlements to record · `foundations/decisions.md:8292-8317` D-25 · `foundations/decisions.md:7849-7912` D-121 · `foundations/decisions.md:7460-7482` D-193 · `foundations/decisions.md:7151-7193` D-145 · `foundations/decisions.md:12986-12998` D-451 · `foundations/decisions.md:13216-13228` D-471 · `foundations/invariants.md:264-274` exploring-reveal · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries D-25, D-145, D-451, D-177 · `src/browser/sim/hex.ts` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md`
- **Model:** strongest — it designs the reveal by a spell and the mending of a piece in the hand
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/sim/sense-renew.test.mjs` written first and failing („Wyczuj — Mech” revealing the nearest unrevealed tile with moss within 2 steps, the earlier in the list of two equally near, the character's own unrevealed tile with moss included, the moss and the other items on it entering the Understanding; „Szersze wyczucie” revealing two; one finding no moss taking 10 energy, revealing nothing and giving no practice; „Odnów — Tłuk” taking 4 blows off the wear of the club in the hand, 6 with a rank of „Głębsza odnowa”, never below 0, the club of the backpack as it was; 15 energy taken at the landing) · `node scripts/test-node-file.mjs tests/sim/piece-wear.test.mjs` · `node scripts/test-node-file.mjs tests/sim/weapon-wear.test.mjs` · `node scripts/test-node-file.mjs tests/sim/discovery.test.mjs` · `python -B scripts/test.py tests/invariants/test_exploring_reveal.py` · `python -B scripts/test.py tests/invariants/test_minute_span_split.py` · `python -B scripts/test.py tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8

Rows of the task's *Settlements to record* that the section above names:
- row 11 — „Wyczuj — {rzecz}” odsłania najbliższy nieodsłonięty kafelek w promieniu 2 kroków, na którym ta rzecz leży, z odkryciami jak po eksploracji, a promień obejmuje też pole, na którym postać stoi; wykonuje się, gdy w promieniu jest jakikolwiek nieodsłonięty kafelek, a czar, który nic nie znalazł, zabiera energię i nie daje wprawy. — D-25
- row 13 — Czar „Odnów — {rzecz}” działa poza walką na egzemplarz w ręce głównej, którego rodzaj dane gry każą naprawiać — ten sam znak co cele naprawy sznurem, dziś sam tłuk, patyk nie — i cofa 4 ciosy jego zużycia; nie wykonuje się, gdy w ręce głównej nie ma takiego przedmiotu albo nie jest on zużyty. — D-145


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:33-34` To do

```text
6. „Wyczuj — {rzecz}” (pytanie Q2, punkt 6): celem jest rzecz, która leży na mapach, jak przy „Idź” i „Zbierz” (D-289); czar odsłania najbliższy nieodsłonięty kafelek w promieniu 2 kroków, na którym ta rzecz leży, z odkryciami jak po eksploracji (D-25, D-121); wykonuje się, gdy w promieniu jest jakikolwiek nieodsłonięty kafelek, a inaczej ma powód „wokół wszystko odkryte”; czar, który nic nie znalazł, zabiera energię i nie daje wprawy. Promień liczy się w krokach siatki sześciokątnej (`hexDistance` w `src/browser/sim/hex.ts`) i obejmuje także pole, na którym postać stoi — przy skutku i przy tym, czy czar się wykonuje — jak w starej grze (pytanie Q7): mag na nieodsłoniętym polu, na którym leży szukana rzecz, odsłania je czarem. Spośród pól równie bliskich czar odsłania to, które stoi wcześniej na liście pól mapy, jak `nearestTile` w `src/browser/sim/hex.ts` („Ties go to the earlier tile in the list”), bez losowania; z „Szerszym wyczuciem” odsłania tyle najbliższych pól z szukaną rzeczą, ile daje gałąź, a mniej, gdy mniej ich jest w promieniu.
7. „Odnów — {rzecz}” (pytania Q2, punkt 7, Q5 i Q3): celami są tylko przedmioty, którym dane gry dają ten sam znak naprawy co celom naprawy sznurem z zadania 9 — dziś sam tłuk, patyk nie. Czar działa poza walką (D-140), naprawia egzemplarz, który trzyma ręka główna (D-451; zadanie 10 robi ze zużycia tłuka liczbę egzemplarza), i cofa 4 ciosy jego zużycia; nie wykonuje się, gdy w ręce głównej nie ma przedmiotu do naprawy albo nie jest on zużyty, z powodem „nic do naprawy”, więc inaczej niż naprawa sznurem nie czeka na 10 straconych ciosów.
```

### `.runs/task-cycles/czary-maga/task.md:45-45` To do

```text
18. „Odnów — Tłuk” działający na tłuk poza ręką spotyka decyzję, że czynność używa egzemplarza, który trzyma wyposażenie (D-451, po zadaniu 10); cykl rozstrzyga, który egzemplarz odnawia czar, i zapisuje to przy D-451. Dopisane przez doradcę dnia 2026-11-30 z przeglądu poprawki zadania 10 (https://github.com/mariusznazar/loop2/pull/190, *Findings outside the task's scope*); dziś bez sprzeczności.
```

### `.runs/task-cycles/czary-maga/task.md:128-132` Questions to settle

```text
- Q7. Czy „Wyczuj — {rzecz}” liczy w swoim promieniu także pole, na którym postać stoi — przy tym, co odsłania, i przy tym, czy się wykonuje?
  - Answer: a — pole pod magiem się liczy, jak w starej grze, i przy tym, co czar odsłania, i przy tym, czy się wykonuje: mag, który stoi na nieodkrytym polu z mchem i rzuca „Wyczuj — mech”, odkrywa to pole w 5 minut za 10 energii natury, a „Eksploruj” robi to samo w 20 minut bez energii. Koszt podany przy drodze: nic ponad zadanie; cofnięcie tanie — jeden warunek w kodzie i zdanie wpisu. Słaby punkt podany przy drodze: mag z energią odkrywa pole pod sobą cztery razy szybciej niż „Eksploruj”, gdy leży na nim szukana rzecz, więc czar bywa tańszą eksploracją. Materiał: ustawienie Q2, punkt 6 („w promieniu 2 kroków”, bez słowa o polu postaci); stara gra, `a path on the author's disk`, gałąź `feat/archetypes`, `src/sim/terrain.ts`, `tilesWithin`: „Kafelki w promieniu `steps` kroków od `from`, łącznie z nim samym”; wcześniejsze sformułowanie tego dokumentu „odsłania kafelek, na którym postać nie stoi” było refinera, nie Mariusza.
  - Not chosen:
    - b) pole pod magiem się nie liczy ani przy tym, co czar odkrywa, ani przy tym, czy się wykonuje; mag na jedynym nieodkrytym polu w promieniu dostaje „wokół wszystko odkryte” — jeden warunek przy odmowie i przy skutku, odejście od starej gry; tę drogę wskazywała niezależna krytyka.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, drugi pakiet rundy, pozycja 10 = pytanie Q7 rozmowy `.runs/project-refinement/czary-maga.md` repozytorium loop2 (tura 30): „10 a (jak w starej grze)”; brzmienie pokazane: `.runs/project-refinement/kamien-i-tluk.md`, tura 27, pozycja 10.
```

### `.runs/task-cycles/czary-maga/task.md:242-244` Settlements to record

```text
| 11 | „Wyczuj — {rzecz}” odsłania najbliższy nieodsłonięty kafelek w promieniu 2 kroków, na którym ta rzecz leży, z odkryciami jak po eksploracji, a promień obejmuje też pole, na którym postać stoi; wykonuje się, gdy w promieniu jest jakikolwiek nieodsłonięty kafelek, a czar, który nic nie znalazł, zabiera energię i nie daje wprawy. | sentence of D-25 | Pytanie Q2, punkty 6 i 8 (Not chosen tam), i pytanie Q7 („10 a (jak w starej grze)”; Not chosen: b) — wybór Mariusza | czy czar odsłania też kafelek bez szukanej rzeczy, czy przepada bez energii, czy daje wprawę i czy sięga pola pod postacią | accepted — wybór Mariusza |
| 12 | Celem „Wyczuj” jest tylko rzecz, która leży na mapach, tak jak celem „Idź”, „Zbierz”, „Obchód” i „Tu leży mniej niż”. | sentence of D-289 | Pytanie Q2, punkt 6 (Not chosen tam) — wybór Mariusza | czy w wyborze celu Wyczuj stoi też opatrunek albo tłuk | accepted — wybór Mariusza |
| 13 | Czar „Odnów — {rzecz}” działa poza walką na egzemplarz w ręce głównej, którego rodzaj dane gry każą naprawiać — ten sam znak co cele naprawy sznurem, dziś sam tłuk, patyk nie — i cofa 4 ciosy jego zużycia; nie wykonuje się, gdy w ręce głównej nie ma takiego przedmiotu albo nie jest on zużyty. | sentence of D-145 | Pytanie Q2, punkt 7 (Not chosen: każdy przedmiot, który się zużywa, patyk też; inne liczby), pytanie Q5 (Not chosen: a, c) i pytanie Q3 (Not chosen: b, c) — wybór Mariusza | czy czar naprawia patyk, egzemplarz z plecaka czy z ręki i czy czeka na próg zużycia jak naprawa sznurem | accepted — wybór Mariusza |
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-25 — `foundations/decisions.md:8375-8412`
- D-121 — `foundations/decisions.md:7924-7995`
- D-193 — `foundations/decisions.md:7529-7551`
- D-145 — `foundations/decisions.md:7193-7243`
- D-451 — `foundations/decisions.md:13109-13123`
- D-471 — `foundations/decisions.md:13341-13353`
- D-177 — `foundations/decisions.md:7417-7459`

Invariants (`foundations/invariants.md`):

- `exploring-reveal` — `foundations/invariants.md:264-274`

Other ranges:

- `foundations/part_map.md:34-65` simulation

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-25, D-145, D-451, D-177

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names

- `src/browser/sim/hex.ts`

## Every file you change — read it whole before you change it

- `src/browser/sim/spells.ts`
- `src/browser/sim/run.ts`
- `src/browser/sim/understanding.ts`
- `src/browser/sim/wear.ts`
- `tests/sim/sense-renew.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- Every test file you create under `tests/sim/` goes into `tap.testFiles` of `stryker.config.json` (alphabetical place); run `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` among your checks (allowed as a reach beyond your *Change*). Run the test of the rule of size (`python -B scripts/test.py tests/quality/test_function_and_file_size.py`) too: `run.ts` stands at 768 of 800 lines of code; your code goes in `src/browser/sim/spells.ts`, `run.ts` gains calls only.
- Slice 8 made `src/browser/sim/spells.ts` (the query of Otulina and its start and step) and added `spell.warmth` to the data and the Otulina note texts to `body-row.ts`; read the module as it stands and extend it; the energy of an ordinary spell is paid at the moment it lands (slice 7's payment, which slice 8 used for „Otul”).


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
