# Handoff — executor of slice 7, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `72b00af4859da23310ab897dea419d8bdf527721`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 7 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 7 — The rule panel greys a suppressed action

- **Goal:** in the pick of the action field of the rule panel during a map run on a map that suppresses a skill, an action of that skill stands greyed with „wygaszone na tej mapie”, and one that is also a branch the character did not buy with „gałąź niewykupiona” (D-289 as changed, row 3, in the order of row 11); outside a map run nothing changes. `actionPick` in `src/browser/view/program-editor.ts` reads the function and the words Slice 6 gives in the simulation (`PICK_REASONS` takes the words from there, as it takes `BRANCH_NOT_BOUGHT`) and names no map, skill or archetype (invariant content-identifiers). The file changes by search within the lines its *Read* names. Also, the minutes and prices the rule panel gives for an action or its target during a map run on such a map are the ones the character has there, without the branches the map suppresses (D-120): the reads of the run's skills for them in `src/browser/view/program-editor.ts` and `src/browser/view/item-target-pick.ts` take `skillsOn` of the character's skills and the map of the map run, the function Slice 5 added to `src/browser/sim/understanding.ts`; the failing case for it stands in the same new test file. The failing test comes first, in a new file `tests/view/suppressed-pick.test.mjs`, on a map run on Martwa strefa from the game's data, with the helpers of the existing cases as the ranges of `tests/view/program-editor.test.mjs` show them.
- **Change:** `src/browser/view/program-editor.ts` · `src/browser/view/item-target-pick.ts` · `tests/view/suppressed-pick.test.mjs`
- **Read:** `src/browser/view/program-editor.ts:590-900` · `src/browser/view/item-target-pick.ts` · `tests/view/program-editor.test.mjs:1-64` · `tests/view/program-editor.test.mjs:1050-1130` · `tests/view/program-editor.test.mjs:1257-1290` · `src/browser/sim/understanding.ts:232-289` · `.runs/task-cycles/mapy-maga/task.md:30-34` To do, item 3 · `.runs/task-cycles/mapy-maga/task.md:223-223` Settlements to record, row 3 · `.runs/task-cycles/mapy-maga/task.md:231-231` Settlements to record, row 11 · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `foundations/decisions.md:10258-10313` D-289 · Foundation entries row D-289
- **Model:** same — its reading stands near the limit of reading (the styleguide and the testing guidelines whole), which the smallest class has the least room for.
- **Risk:** none
- **Checks:** `npm test -- tests/view/suppressed-pick.test.mjs` (written first, failing on the base of the slice) · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/spells-pick.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Foundation entries row D-289

Rows of the task's *Settlements to record* that the section above names:
- row 3 — W panelu reguł przejścia czynność umiejętności, którą mapa przejścia wygasza, stoi wyszarzona z powodem „wygaszone na tej mapie”. (written in D-289, see the ranges below)
- row 11 — Gdy reguła albo komórka panelu reguł ma kilka powodów, stoją w kolejności starej gry: najpierw „jeszcze nieodkryte: {name}”, potem „gałąź niewykupiona”, na końcu „wygaszone na tej mapie”. (written in D-310 and D-289, see the ranges below)

## Passages your *Read* names, word for word


`.runs/task-cycles/mapy-maga/task.md:30-34` To do, item 3:

3. Wygaszanie umiejętności przez mapę (Q3): dane mapy wymieniają wygaszone umiejętności, a na tej mapie postać nie używa ich czynności ani gałęzi, choćby je miała, tak jakby nie stały wśród predyspozycji jej archetypu. Reguła z taką czynnością jest pomijana jak reguła spoza repertuaru (D-126) i w edytorze kopii przejścia ma powód „wygaszone na tej mapie”; karta mapy ma w części „Odbiera” wiersz „gasi: {umiejętność}”, jak karta starej gry. Zmienia to D-120, D-327 i zdania o powodach D-289, D-308 i D-310, jak podaje *Decisions in play*. Dalej, z rozstrzygnięć listy decyzji (`.runs/decisions-list/mapy-maga.md` repozytorium loop2, *Verdicts* V1–V4):
   - wygaszenie odbiera tylko użycie: odkrycie działa na tej mapie jak na każdej (D-119), a „ani gałęzi” obejmuje też bierne skutki wykupionych gałęzi wygaszonej umiejętności, jak w starej grze (`src/sim/focus.ts`: „wygaszenie drzewa zdejmuje jedno i drugie, nie tylko czynności, które ono hoduje”);
   - powód „wygaszone na tej mapie” bierze się z osobnego sprawdzenia mapy przejścia, nie z wyjęcia umiejętności z wiedzy, którą pokazuje edytor (`knownRepertoire` w `src/browser/sim/understanding.ts`), więc odkryta czynność wygaszonej umiejętności nigdy nie ma powodu „jeszcze nieodkryte”;
   - gdy reguła albo komórka panelu ma kilka powodów, stoją w kolejności starej gry, którą D-310 przyjmuje („the order is that of loop”; `whySilent` w `src/sim/focus.ts` starej gry): najpierw „jeszcze nieodkryte: {name}”, potem „gałąź niewykupiona”, na końcu „wygaszone na tej mapie”;
   - wiersze „gasi: {umiejętność}” podają nazwę umiejętności z danych (np. „Rzucanie czaru Płomyk”), każdy w `warning`, za wierszami pułapów, jak `src/components/probe/MapPage.tsx` starej gry; część „Odbiera” stoi też na mapie bez pułapów, gdy ma takie wiersze — dziś mapa bez pułapu nie ma tej części (`capLines` w `src/browser/view/map-lines.ts`; test „a map with no cap has no part „Odbiera”” w `tests/view/maps-screen.test.mjs`).

`.runs/task-cycles/mapy-maga/task.md:223-223` Settlements to record, row 3:

| 3 | W panelu reguł przejścia czynność umiejętności, którą mapa przejścia wygasza, stoi wyszarzona z powodem „wygaszone na tej mapie”. | sentence of D-289 | Q3, odpowiedź „30 a”; *Not chosen* pod Q3 | czy panel reguł w przejściu pozwala wybrać czynność wygaszonej umiejętności i z jakim powodem ją szarzy |

`.runs/task-cycles/mapy-maga/task.md:231-231` Settlements to record, row 11:

| 11 | Gdy reguła albo komórka panelu reguł ma kilka powodów, stoją w kolejności starej gry: najpierw „jeszcze nieodkryte: {name}”, potem „gałąź niewykupiona”, na końcu „wygaszone na tej mapie”. | sentence of D-310 | *To do* 3 (`whySilent` w `src/sim/focus.ts` starej gry); Mariusz przez doradcę dnia, w jego imieniu, 2026-11-29, tura 28 rozmowy `.runs/project-refinement/mapy-maga.md`: „Dodaj też wiersz z kolejnością powodów odmowy (jeszcze nieodkryte, gałąź niewykupiona, wygaszone na tej mapie), jeśli nie trzymają jej już D-289 i D-310.”; D-289 przy 71cb1f1c kolejności nie podaje, a D-310 stawia gałąź niewykupioną po powodach walki, świata z plecakiem i energii natury, lecz „jeszcze nieodkryte: {name}” łączy z nią słowem „or” i nowego powodu nie umieszcza | który z trzech powodów reguła albo komórka pokazuje, gdy pasuje więcej niż jeden — np. „wygaszone na tej mapie” jako pierwszy |

## Foundation entries to read, each whole, with their current ranges

- D-289: `foundations/decisions.md:10272-10336`
- D-289, as the foundation step wrote it: `foundations/decisions.md:10272-10336`

## Guidelines, code and tests to read

- `src/browser/view/program-editor.ts:590-900`
- `src/browser/view/item-target-pick.ts`
- `tests/view/program-editor.test.mjs:1-64`
- `tests/view/program-editor.test.mjs:1050-1130`
- `tests/view/program-editor.test.mjs:1257-1290`
- `src/browser/sim/understanding.ts:85-135` (`suppressedActionOn`, `suppressedOn`, `skillsOn`) and `src/browser/sim/understanding.ts:225-300` (the current range of the plan's `232-289`: `editorRepertoire`, `knownRepertoire`, `BRANCH_NOT_BOUGHT`, `SUPPRESSED_ON_MAP`)
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/styleguide-browser-view.md`
- `guidelines/testing.md`

Slices 4 to 6 (commits 11053693, 970c2d53, 72b00af4) added `suppressedOn`, `skillsOn`, `suppressedActionOn` and the words `SUPPRESSED_ON_MAP` to `src/browser/sim/understanding.ts`. Slice 6 did not walk in the running game the reason a rule row of a suppressed spell reads on Martwa strefa; where your walk of the rule panel is on that map, read that row too and report it.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-7/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-7-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.
