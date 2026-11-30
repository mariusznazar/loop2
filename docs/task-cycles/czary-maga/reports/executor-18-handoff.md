# Handoff — the executor of slice 18 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 18** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `d674d26996c82ea29f41eb1bb5cbcf127f2cfbf9`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-18-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-18/` of the worktree.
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

### Slice 18 — the new trees on Postać and in Wiedza

- **Goal:** A new test `tests/view/spell-trees.test.mjs` holds, from the changed D-199 and D-416, that the five trees stand on the screen Postać and in Wiedza as the others do: each numeric branch with its description and its values in its unit — „Dłuższa otulina” 60 → 80 → 100 „min”, „Tańsza otulina” 25 → 20 → 15 „energii natury”, „Mocniejsza iskra” 6 → 8 → 10 → 12 „obrażeń”, „Dalsze wyczucie” 2 → 3 → 4 „kroki”, „Szersze wyczucie” 1 → 2 → 3 „szt.”, „Głębsza odnowa” 4 → 6 → 8 → 10 „ciosów” (Q8 point 3) — and „Druga skóra”, „Rozbłysk” and „Zawierucha” with their price and no values „teraz → po kupnie” on Postać and no line of steps in Wiedza. The screens draw this from the data of slice 1 with no change of their code; where the test shows a screen that does not, the slice stops and reports the screen and the case.
- **Change:** `tests/view/spell-trees.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:35-35` To do · `.runs/task-cycles/czary-maga/task.md:136-137` Questions to settle · `foundations/decisions.md:7579-7609` D-199 · `foundations/decisions.md:4849-4888` D-416 · the plan's Foundation entries D-199 and D-416, D-379 · `src/browser/view/character-skills.ts` · `src/browser/view/knowledge-lines.ts` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/view/spell-trees.test.mjs` · `node scripts/test-node-file.mjs tests/view/character-skills.test.mjs` · `node scripts/test-node-file.mjs tests/view/knowledge-lines.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17

Rows of the task's *Settlements to record* that the section above names:


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:35-35` To do

```text
8. Drzewa i gałęzie (pytanie Q2, punkt 8; progi wprawy jak w starej grze): „Rzucanie czaru Otulina” — progi 5 · 15 · 35, gałęzie „Dłuższa otulina” (+20 minut Otuliny na stopień, ceny 1 · 1), „Tańsza otulina” (−5 energii natury na stopień, ceny 1 · 1) i „Druga skóra” (nie liczba: Otulina nie mija z czasem, a pęka po 3 ciosach, cena 3); „Rzucanie czaru Iskra” — 10 · 30 · 70, „Mocniejsza iskra” (punkt 4, ceny 1 · 1 · 1) i „Rozbłysk” (nie liczba: pierwszy cios starcia zawsze należy do postaci, także gdy na nią napadnięto, cena 3; D-140); „Rzucanie czaru Podmuch” — 5 · 15 · 30, „Zawierucha” (cena 3); „Rzucanie czaru Wyczucie” — 10 · 30 · 70, „Dalsze wyczucie” (+1 krok promienia na stopień, ceny 1 · 2) i „Szersze wyczucie” (+1 kafelek odsłonięty naraz na stopień, ceny 1 · 2); „Rzucanie czaru Odnowa” — 5 · 15 · 35, „Głębsza odnowa” (+2 cofnięte ciosy na stopień, ceny 1 · 1 · 1). Drzewo każdego nowego czaru stoi wśród predyspozycji Maga żywiołów (`src/browser/sim/data/archetypes.ts`, `predispositions`), bo czynność, którą rozwija umiejętność spoza predyspozycji archetypu, jest dla postaci zamknięta (D-120). Drzewa stoją na ekranie Postać i w Wiedzy tak jak pozostałe (D-199, D-416); gałęzie, które nie są liczbą — „Druga skóra”, „Rozbłysk” i „Zawierucha” — stoją tam jak „Obchód”, „Czysty płomień”, „Zwiad” i „Ucisk”: z ceną, bez wartości „teraz → po kupnie” i bez linii stopni. Przy „Drugiej skórze” do 3 ciosów liczy się każdy cios stworzenia, także ten, który odskok zmniejszył do zera (D-144: „the strike consumes it with damage floored at zero”; stara gra, `src/sim/combat.ts`: „Każdy cios, który doszedł, zdejmuje jeden.”, odejmowane przy każdym ciosie stworzenia), a Otulina nie zmniejsza obrażeń. Z „Rozbłyskiem” postać działa pierwsza w każdej turze starcia, nie tylko w pierwszej (D-140; `src/browser/sim/combat.ts`, `resolveCombat`: w każdej turze działa najpierw stworzenie, które napadło, potem postać — „Rozbłysk” zamienia tę kolejność na całe starcie; stara gra, `src/sim/data/skills.ts`: „postać ma pierwszą turę każdego starcia”), a zapis starcia (D-147) podaje czynności w kolejności, w jakiej zaszły. Każdy dokonany czar daje jedną wprawę drzewu, które rozwija, czary walki w minucie, w której starcie się rozstrzyga (D-193). Pięć nowych drzew stoi w danych umiejętności i w predyspozycjach po drzewach, które już są, w kolejności tego punktu, jak w danych starej gry, gdzie drzewa czarów stoją na końcu. Opisy gałęzi na ekranie Postać i w Wiedzy (pytanie Q8, punkt 2): „Dłuższa otulina” — „Otulina trwa dłużej”; „Tańsza otulina” — „Otul kosztuje mniej energii natury”; „Druga skóra” — „Otulina nie mija z czasem, pęka po 3 ciosach”; „Mocniejsza iskra” — „Większe obrażenia Iskrą”; „Rozbłysk” — „Pierwszy cios starcia zawsze należy do postaci, także napadniętej”; „Zawierucha” — „Odbiera stworzeniu dwie najbliższe tury, a starcie trwa”; „Dalsze wyczucie” — „Wyczucie sięga dalej”; „Szersze wyczucie” — „Więcej pól odsłoniętych jednym Wyczuciem”; „Głębsza odnowa” — „Odnowa cofa więcej ciosów zużycia”. Jednostka przy wartości „teraz → po kupnie”, jedna stała na gałąź, jak dziś (pytanie Q8, punkt 3): „Dłuższa otulina” „min” (60 → 80 → 100), „Tańsza otulina” „energii natury” (25 → 20 → 15), „Mocniejsza iskra” „obrażeń” (6 → 8 → 10 → 12), „Dalsze wyczucie” „kroki” (2 → 3 → 4), „Szersze wyczucie” „szt.” (1 → 2 → 3), „Głębsza odnowa” „ciosów” (4 → 6 → 8 → 10).
```

### `.runs/task-cycles/czary-maga/task.md:136-137` Questions to settle

```text
    2. Opisy gałęzi na ekranie Postać i w Wiedzy, krótko jak dzisiejsze („Większe obrażenia patykiem”, „Krótsze rzucanie Płomyka”), ze słowem „pole” zamiast „kafelek”, bo tak gra mówi dziś graczowi („Odkrywa również sąsiednie pola”): Dłuższa otulina — „Otulina trwa dłużej”; Tańsza otulina — „Otul kosztuje mniej energii natury”; Druga skóra — „Otulina nie mija z czasem, pęka po 3 ciosach”; Mocniejsza iskra — „Większe obrażenia Iskrą”; Rozbłysk — „Pierwszy cios starcia zawsze należy do postaci, także napadniętej”; Zawierucha — „Odbiera stworzeniu dwie najbliższe tury, a starcie trwa”; Dalsze wyczucie — „Wyczucie sięga dalej”; Szersze wyczucie — „Więcej pól odsłoniętych jednym Wyczuciem”; Głębsza odnowa — „Odnowa cofa więcej ciosów zużycia”.
    3. Jednostka przy wartości „teraz → po kupnie” — jedna stała na gałąź, jak dziś: Dłuższa otulina „min” (60 → 80 → 100), Tańsza otulina „energii natury” (25 → 20 → 15), Mocniejsza iskra „obrażeń” (6 → 8 → 10 → 12), Dalsze wyczucie „kroki” (2 → 3 → 4), Szersze wyczucie „szt.” (1 → 2 → 3, jak dziś „Pełna garść”), Głębsza odnowa „ciosów” (4 → 6 → 8 → 10).
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-199 — `foundations/decisions.md:7648-7679`
- D-416 — `foundations/decisions.md:4849-4888`
- D-379 — `foundations/decisions.md:7768-7814`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-199 and D-416, D-379

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`

## Files and ranges of code or tests your *Read* names

- `src/browser/view/character-skills.ts`
- `src/browser/view/knowledge-lines.ts`

## Every file you change — read it whole before you change it

- `tests/view/spell-trees.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
