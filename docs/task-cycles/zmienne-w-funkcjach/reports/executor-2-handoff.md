# Handoff — slice 2, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-2-report.md
- Your directory for working copies: .runs/executor-2/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:48-56)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 2 — the program check takes variables and values

- **Goal:** `src/browser/sim/program-check.ts`, which reads programs and functions from outside, takes what Slice 1 brings and refuses the rest. (Slice 1 gave a function an optional ordered list of variables — number, name, kind, initial value — with a counter, gave a place of a rule an optional mark with the number of a variable, and gave a use the value of each variable by its number; `function-variables.ts` says which things fit.) The content of a function (`FunctionContent`) carries the variables and their counter beside the rules; choice 6, word for word: "Every change of the variables of a function — adding, naming, deleting — goes as a change of its content, the same way as a change of its rules, so no act of its own is added for it." The check refuses: an eleventh variable; an empty name or one repeated in the function, letter case aside (its length has no limit); two variables of one number or a number not below the counter; a mark that names no variable of the function, a thing where a number stands or the reverse, or a number variable of another kind of condition; a mark in a rule of a program or in the condition of a group; an initial value or a value of another kind, a number outside the range or the step of its condition, for the camp by the camp's numbers; an unknown key. A use holds a value for exactly the variables its function has; the check of an edit and the check of a stored program both refuse a use with one missing or one too many. A thing that does not fit is no fault for the check: it is kept. A gone part as a value is taken from a stored document, and in an edit only where the program held it before, as D-547 has it for other elements. In a map run a value the map lacks is taken where the use already has it, and in a function put into the copy, as D-990 has it. A camp function takes only things and numbers a camp program may hold. A crafted input makes the check refuse, never throw another error or hang. The file has 682 of 800 lines and grows by about 80, so it needs no move. The table of files of `guidelines/coding-simulation-module.md` gets the line of `function-variables.ts`.
- **Change:** `src/browser/sim/program-check.ts` · `src/browser/sim/function-variables.ts` · `tests/sim/function-variables-check.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts:40-190` Condition, Action, GonePart · `src/browser/sim/types.ts:190-310` FunctionUse, ProgramFunction, ProgramCopy · `src/browser/sim/action-targets.ts` · `src/browser/sim/camp-programs.ts` · `src/browser/sim/program-functions.ts` · `tests/sim/function-fixture.mjs` · `tests/sim/program-functions.test.mjs:485-620` the program check takes a use, the check of a function · `.runs/task-cycles/zmienne-w-funkcjach/task.md:27-28` To do · `.runs/task-cycles/zmienne-w-funkcjach/task.md:37-37` To do, item 4 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:40-41` To do, item 5 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:51-51` To do, item 12 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:54-55` To do, items 15 and 16 · `foundations/invariants.md:374-406` program-closed-lists, program-world-reference · `foundations/decisions.md:10080-10110` D-376 · `foundations/decisions.md:10187-10231` D-547, D-992 · `foundations/decisions.md:10513-10530` D-990 · `foundations/glossary.md:59-76` program rule, function · `foundations/part_map.md:37-56` simulation · Foundation entries, rows 1, 10, 17 and 19
- **Model:** same — the cases are listed, but a trust boundary holds them
- **Risk:** trust boundary — `src/browser/sim/program-check.ts` reads programs from outside
- **Checks:** first the failing case of a valid function with a thing and a number in the new test file; then `npm run build`, `node --test --test-concurrency=2 tests/sim/function-variables-check.test.mjs tests/sim/program-functions.test.mjs tests/sim/function-acts.test.mjs tests/sim/function-copy.test.mjs tests/sim/camp-programs.test.mjs tests/sim/import-cycles.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Funkcja może mieć najwyżej dziesięć zmiennych, każda z nazwą; zmienna jest rzeczą albo liczbą, nigdy czarem, czynnością, warunkiem ani miejscem wyposażenia. — D-1200, D-1140
- Settlements to record, row 10 — Zmienna z liczbą należy do jednego rodzaju warunku i ma jego jednostkę i zakres. — D-1205
- Settlements to record, row 17 — Zmienna to nazwana część funkcji, w którą każde użycie wpisuje swoją rzecz albo liczbę. — glossary variable

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — what a variable of a function is: at most ten, named, a thing or a number, and what is none — D-1200, D-1140
- Foundation entries, row 10 — a number belongs to one kind of condition — D-1205
- Foundation entries, row 17 — „zmienna” — glossary variable
- Foundation entries, row 19 — a value the use already has that the map lacks; the camp's things and numbers — D-990, D-992

## Foundation entries it names, at their current ranges (read each whole)

- D-376 — foundations/decisions.md:10086-10115
- D-547 — foundations/decisions.md:10193-10217
- D-990 — foundations/decisions.md:10531-10546
- D-992 — foundations/decisions.md:10220-10241
- D-1140 — foundations/decisions.md:10566-10579
- D-1200 — foundations/decisions.md:10744-10760
- D-1205 — foundations/decisions.md:10833-10847
- invariant program-closed-lists — foundations/invariants.md:374-383
- invariant program-world-reference — foundations/invariants.md:396-405
- glossary program rule — foundations/glossary.md:59-63
- glossary function — foundations/glossary.md:71-75
- glossary variable — foundations/glossary.md:77-81
- glossary rule group — foundations/glossary.md:65-69

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:27-28

1. Funkcja może mieć najwyżej dziesięć zmiennych. Zmienna ma nazwę i jest rzeczą albo liczbą. Rzecz stoi tam, gdzie warunek albo czynność wymienia rzecz, a liczba tam, gdzie warunek ma liczbę. Ognisko, piec i wędrowcy, wymienieni w nazwach czynności takich jak „Zapal — ognisko”, rzeczami nie są. Czar, cała czynność, warunek i miejsce wyposażenia zmienną nie są. Funkcja bez zmiennych działa jak dziś.
2. Reguła, która używa funkcji, podaje wartość każdej jej zmiennej. Postać działa tak, jakby w miejscu użycia stały reguły funkcji z wpisanymi wartościami. Każde użycie ma swoje wartości, także w tym samym programie. W jednym użyciu ta sama rzecz może stać w dwóch zmiennych.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:37-37

4. Nazwę zmiennej podpowiada gra: „rzecz” albo „liczba”, a gdy jest zajęta, z pierwszym wolnym „(n)”. Gracz może ją zmienić. Nazwa nie może być pusta ani powtórzyć się w tej samej funkcji; wielkość liter się nie liczy. Długości nazwy nic nie ogranicza, jak przy funkcjach.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:40-41

   - W trakcie przejścia rzecz, która musi leżeć na mapie, a jej tam nie ma, jest wyszarzona z powodem „nie ma go na tej mapie”. Wartość, którą użycie już ma, zostaje. To jedyny powód wyszarzenia: rzecz, której ta postać nie umie zrobić, da się wybrać, a regułę gra pomija jak dziś, z powodem.
   - Liczba ma jednostkę, zakres i krok warunku, do którego należy.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:51-51

12. Użycie ma zawsze dokładnie te zmienne, które ma jego funkcja. Gdy zapis z przejścia doda funkcji zmienną, użycia w innych programach dostają jej wartość początkową, a wartość zmiennej, której funkcja już nie ma, znika.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:54-55

15. Zapis gry przechowuje zmienne i wartości, a numer wersji zapisu rośnie. Funkcje i użycia ze starszego zapisu wchodzą bez zmian. Rzecz, której gra już nie ma, stoi w użyciu jako „nie działa w tej wersji: {nazwa}”; pomijane są tylko reguły funkcji, w których ona stoi, a gracz wybiera inną.
16. Funkcja obozowa ma zmienne na tych samych zasadach, tylko z rzeczami i liczbami dozwolonymi w programie obozowym.

## Working copies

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


## Limits of this computer (from the human, bind every agent)

- Before every test run and every build check that at least 5 GB of memory are free. Run tests in 2 processes.
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only with the one test that must catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser: one at a time on this computer, with at least 6 GB free, headless.
- Other sessions work on this computer and repository: a fight with announced attacks changes `types.ts`, `program-check.ts` and the save version on its own branch; do not touch other worktrees.
- Model ceiling: opus. Naming in game texts, decisions and glossary: „zmienna”, never „puste miejsce”.


## What Slice 1 left, which your slice stands on (from its executor)

- `types.ts`: `VariableId`, `FunctionVariable` (`{ id, name, kind: "thing", initial }` or `{ id, name, kind: "number", condition, initial }`, `condition` being the kind of condition), `ProgramFunction.variables?` and `nextVariableId?`, `FunctionUse.values?` (by the variable's number), `VariableValue` (a thing, `{ gone }` or a number). The marks are `thingVariable?` beside `item` or `resource`, and `numberVariable?` beside `value`; the type gives none to a place of the gear. `MisfitPart` is `{ gone: <name>, misfit: true }`.
- `function-variables.ts`: `MOST_VARIABLES`, `variablePlaces(rules, id)`, `thingsFitting(function, id)` (does not look at what is discovered), `filledRule(rule, function, use)`, `unfitRules(function, use)`.
